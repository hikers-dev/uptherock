import React, {useRef, useEffect, useState} from 'react';
import {Dimensions, Text, View} from 'react-native';
import MapboxGL from '@rnmapbox/maps';
import styled from 'styled-components/native';
import {useMapContext} from '../../context/MapContext';
import {use} from 'react';

const accessToken =
  'sk.eyJ1IjoieWFob2hlaGUiLCJhIjoiY201YnlnanlvNGZzNTJrcjBkOWptNXRyMiJ9.8B0IXh-_cse8lR-PR0WgqQ';
const accessTokenPK =
  'pk.eyJ1IjoiaHl1bmpvbmciLCJhIjoiY2x5bWJnOWd1MGg2NTJrb2poaGNsd3F1cSJ9.oT2Nd1d7u7UAeS7L-lovBw';
MapboxGL.setAccessToken(accessToken);
// Map Matching API 호출 함수
const fetchMatchedRoute = async locations => {
  if (locations.length < 2) return;

  const profile = 'walking';

  const coordinates = locations.map(loc => loc.join(',')).join(';');
  const url = `https://api.mapbox.com/matching/v5/mapbox/${profile}/${coordinates}?geometries=geojson&access_token=${accessTokenPK}`;

  try {
    const response = await fetch(url);
    const data = await response.json();

    if (data.code === 'Ok') {
      return data.matchings[0].geometry.coordinates;
    } else {
      console.error('Map Matching API 에러:', data);
      return null;
    }
  } catch (error) {
    console.error('Map Matching API 요청 실패:', error);
    return null;
  }
};

const haversine = (coord1, coord2) => {
  const toRad = value => (value * Math.PI) / 180;
  const R = 6371e3; // 지구 반지름 (미터)
  const lat1 = toRad(coord1[1]);
  const lat2 = toRad(coord2[1]);
  const deltaLat = toRad(coord2[1] - coord1[1]);
  const deltaLon = toRad(coord2[0] - coord1[0]);

  const a =
    Math.sin(deltaLat / 2) * Math.sin(deltaLat / 2) +
    Math.cos(lat1) *
      Math.cos(lat2) *
      Math.sin(deltaLon / 2) *
      Math.sin(deltaLon / 2);

  const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
  return R * c; // 결과값: 미터 단위 거리
};

export default function MapAPI({
  height = Dimensions.get('window').height,
  width = Dimensions.get('window').width,
}) {
  const {
    userLocation,
    setUserLocation,
    setCameraRef,
    totalDistance,
    setTotalDistance,
    state,
    modalState,
    totalAltitude,
    setTotalAltitude,
    currentAltitude,
    setCurrentAltitude,
    setIsUserInteraction,
    isUserInteraction,
    matchedLocationHistory,
    setMatchedLocationHistory,
  } = useMapContext();

  const cameraRef = useRef(null);
  const prevLocationRef = useRef(userLocation);
  const prevAltitudeRef = useRef(null);
  const [currentZoom, setCurrentZoom] = useState(13);
  const [locationHistory, setLocationHistory] = useState([]);

  useEffect(() => {
    setCameraRef(cameraRef);
  }, []);

  useEffect(() => {
    if (!isUserInteraction && cameraRef.current && userLocation) {
      cameraRef.current.moveTo(userLocation);
    }
  }, [userLocation]);
  useEffect(() => {
    if (locationHistory.length > 1) {
      fetchMatchedRoute(locationHistory).then(matchedRoute => {
        if (matchedRoute) {
          setMatchedLocationHistory(matchedRoute);
        }
      });
    }
  }, [locationHistory]);

  return (
    <Container style={{height: height, width: width}}>
      <MapboxGL.MapView
        style={{flex: 1}}
        onRegionDidChange={() => setIsUserInteraction(true)}>
        <MapboxGL.Camera
          ref={cameraRef}
          zoomLevel={currentZoom}
          centerCoordinate={userLocation}
        />
        <MapboxGL.UserLocation
          onUpdate={location => {
            const newLocation = [
              location.coords.longitude,
              location.coords.latitude,
            ];
            const newAltitude = location.coords.altitude;
            if (state === 'start' || state === 'ready') {
              setLocationHistory(prev => [...prev, newLocation]);
            }
            if (state === 'start') {
              const distance =
                haversine(prevLocationRef.current, newLocation) / 1000;
              setTotalDistance(prev => prev + distance);

              if (prevAltitudeRef.current !== null) {
                prevAltitudeRef.current = newAltitude;
              }
              const altitudeDiff = currentAltitude - prevAltitudeRef.current;
              if (altitudeDiff > 0) {
                setTotalAltitude(prev => prev + altitudeDiff);
              }
            }
            setCurrentAltitude(newAltitude);
            prevLocationRef.current = newLocation;
            prevAltitudeRef.current = newAltitude;
            setUserLocation(newLocation);
          }}
        />
        {/* 원본 GPS 경로 (파란색) */}
        {locationHistory.length > 1 && (
          <MapboxGL.ShapeSource
            id="originalRoute"
            shape={{type: 'LineString', coordinates: locationHistory}}>
            <MapboxGL.LineLayer
              id="originalLineLayer"
              style={{lineColor: 'blue', lineWidth: 3}}
            />
          </MapboxGL.ShapeSource>
        )}

        {/* 보정된 경로 (빨간색) */}
        {matchedLocationHistory.length > 1 && (
          <MapboxGL.ShapeSource
            id="matchedRoute"
            shape={{type: 'LineString', coordinates: matchedLocationHistory}}>
            <MapboxGL.LineLayer
              id="matchedLineLayer"
              style={{lineColor: 'red', lineWidth: 3}}
            />
          </MapboxGL.ShapeSource>
        )}
      </MapboxGL.MapView>
      <View
        style={{
          position: 'absolute',
          top: 100,
          left: 10,
          backgroundColor: 'white',
          padding: 10,
        }}>
        <Text>
          총 이동거리: {totalDistance.toFixed(2)}M 누적 고도:{' '}
          {totalAltitude.toFixed(2)}M
        </Text>
        <Text>
          현재 위치: {userLocation[1]}, {userLocation[0]}
        </Text>
        <Text>현재 줌 레벨: {currentZoom}</Text>
        <Text>
          {' '}
          조작 여부: {isUserInteraction ? '사용자 조작 중' : '자동 추적'}
        </Text>
      </View>
    </Container>
  );
}

const Container = styled.View`
  position: absolute;
`;
