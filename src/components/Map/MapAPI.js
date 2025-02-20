import React, {useRef, useEffect, useState} from 'react';
import {Dimensions, Text, View} from 'react-native';
import MapboxGL from '@rnmapbox/maps';
import styled from 'styled-components/native';
import {useMapContext} from '../../context/MapContext';
import axios from 'axios';
import {MapState, ModalState} from '../../constants/Map';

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
      console.log('Map Matching API 응답:', data);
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
// 이동거리 계산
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
// 칼로리 소모량 계산
const calculateCaloriesBurned = (totalTime, met = 7, weight = 70) => {
  // totalTime이 밀리초 단위이므로 시간으로 변환
  const hours = totalTime / (1000 * 60 * 60);
  return met * weight * hours;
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
    totalTime,
    restTime,
    averageSpeed,
  } = useMapContext();

  const cameraRef = useRef(null);
  const prevLocationRef = useRef(userLocation);
  const prevAltitudeRef = useRef(null);
  const [currentZoom, setCurrentZoom] = useState(15);
  const [locationHistory, setLocationHistory] = useState([]);
  //카메라 세팅
  useEffect(() => {
    setCameraRef(cameraRef);
  }, []);
  useEffect(() => {
    if (cameraRef.current && userLocation) {
      cameraRef.current.setCamera({
        centerCoordinate: userLocation,
        zoomLevel: 15,
        animationDuration: 0, // 애니메이션 없이 즉시 설정
      });
    }
  }, [userLocation]);
  // 사용자 위치 추적
  useEffect(() => {
    if (!isUserInteraction && cameraRef.current && userLocation) {
      cameraRef.current.moveTo(userLocation, 0);
    }
  }, [userLocation]);
  // 맵 매칭
  useEffect(() => {
    if (locationHistory.length > 1) {
      fetchMatchedRoute(locationHistory).then(matchedRoute => {
        if (matchedRoute) {
          setMatchedLocationHistory(matchedRoute);
        }
      });
    }
  }, [locationHistory]);

  // 서버로 데이터 전송
  const serverUrl = 'http://15.164.101.201:8080/record';
  const postData = async payload => {
    console.log('📡 axios 요청 시작됨...');

    try {
      console.log('📡 POST 요청 데이터:', JSON.stringify(payload, null, 2));

      const response = await axios.post(serverUrl, payload, {
        headers: {
          'Content-Type': 'application/json',
        },
      });

      console.log('✅ 서버 응답 상태 코드:', response.status);
      console.log('✅ 서버 응답 데이터:', response.data);
    } catch (error) {
      console.error('❌ 서버 요청 실패:', error);

      if (error.response) {
        console.error(
          '❌ 서버 응답 오류:',
          error.response.status,
          error.response.data,
        );
      } else if (error.request) {
        console.error('❌ 요청이 전송되지 않음:', error.request);
      } else {
        console.error('❌ 요청 설정 오류:', error.message);
      }
    }
  };
  useEffect(() => {
    if (modalState === ModalState.COMPLETE) {
      const sendPostRequest = async () => {
        const caloriesBurned = calculateCaloriesBurned(totalTime);
        const payload = {
          mountainName: '관악산',
          totalTime: totalTime || 0,
          restTime: restTime || 0,
          distance: totalDistance || 0,
          speed: averageSpeed || 0,
          accumulatedAltitude: totalAltitude || 0,
          currentAltitude: currentAltitude || 0,
          caloriesBurned: caloriesBurned || 0,
          geoJsonCoordinates: JSON.stringify({
            type: 'LineString',
            coordinates:
              // matchedLocationHistory && matchedLocationHistory.length > 0
              //   ? matchedLocationHistory
              //   : [[0, 0]],
              locationHistory.length > 0 ? locationHistory : [[0, 0]],
          }),
        };

        console.log('📡 postData() 호출됨:', payload);
        await postData(payload);
      };

      sendPostRequest();
    }
  }, [modalState]);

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
