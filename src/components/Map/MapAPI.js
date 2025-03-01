import React, {useRef, useEffect, useState} from 'react';
import {Dimensions, Text, View} from 'react-native';
import MapboxGL from '@rnmapbox/maps';
import styled from 'styled-components/native';
import {useMapContext} from '../../context/MapContext';
import axios from 'axios';
import {MapState, ModalState} from '../../constants/Map';
import {
  fetchMatchedRoute,
  haversine,
  calculateCaloriesBurned,
} from '../../utils/mapUtils';

const accessToken =
  'sk.eyJ1IjoiYWRlbmhpa2VyeiIsImEiOiJjbTdvZWZ2a2QwNjNsMmpxeTZwb2xxb2FtIn0.4rLgH2rikcXsShYwH8MjxQ';
const accessTokenPK =
  'pk.eyJ1IjoiaHl1bmpvbmciLCJhIjoiY2x5bWJnOWd1MGg2NTJrb2poaGNsd3F1cSJ9.oT2Nd1d7u7UAeS7L-lovBw';
MapboxGL.setAccessToken(accessToken);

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
  const [locationHistory, setLocationHistory] = useState([]);

  // 📌 맵 매칭 API 호출
  useEffect(() => {
    if (locationHistory.length > 1) {
      fetchMatchedRoute(locationHistory).then(matchedRoute => {
        if (matchedRoute) setMatchedLocationHistory(matchedRoute);
      });
    }
  }, [locationHistory]);

  // 📌 서버로 데이터 전송
  const postData = async payload => {
    try {
      console.log('📡 POST 요청 데이터:', JSON.stringify(payload, null, 2));
      const response = await axios.post(
        'http://15.164.101.201:8080/record',
        payload,
        {
          headers: {'Content-Type': 'application/json'},
        },
      );
      console.log('✅ 서버 응답:', response.status, response.data);
    } catch (error) {
      console.error(
        '❌ 서버 요청 실패:',
        error.response ? error.response.data : error.message,
      );
    }
  };

  // 📌 등산 기록 저장
  useEffect(() => {
    if (modalState === ModalState.COMPLETE) {
      const sendPostRequest = async () => {
        const payload = {
          mountainName: '관악산',
          totalTime: totalTime || 0,
          restTime: restTime || 0,
          distance: totalDistance || 0,
          speed: averageSpeed || 0,
          accumulatedAltitude: totalAltitude || 0,
          currentAltitude: currentAltitude || 0,
          caloriesBurned: calculateCaloriesBurned(totalTime),
          geoJsonCoordinates: JSON.stringify({
            type: 'LineString',
            coordinates:
              locationHistory.length > 0 ? locationHistory : [[0, 0]],
          }),
        };
        await postData(payload);
      };
      sendPostRequest();
    }
  }, [modalState]);

  // 📌 위치 업데이트 핸들러
  const handleLocationUpdate = location => {
    const newLocation = [location.coords.longitude, location.coords.latitude];
    const newAltitude = location.coords.altitude;

    if (state === 'start' || state === 'ready') {
      setLocationHistory(prev => [...prev, newLocation]);
    }

    if (state === 'start') {
      const distance = haversine(prevLocationRef.current, newLocation) / 1000;
      setTotalDistance(prev => prev + distance);

      const altitudeDiff =
        newAltitude - (prevAltitudeRef.current ?? newAltitude);
      prevAltitudeRef.current = newAltitude; // 먼저 업데이트
      if (altitudeDiff > 0) {
        setTotalAltitude(prev => prev + altitudeDiff);
      }
    }

    prevLocationRef.current = newLocation;
    prevAltitudeRef.current = newAltitude;
    setCurrentAltitude(newAltitude);
    setUserLocation(newLocation);
  };

  return (
    <Container style={{height, width}}>
      <MapboxGL.MapView
        style={{flex: 1}}
        onRegionDidChange={() => setIsUserInteraction(true)}>
        <MapboxGL.Camera
          ref={cameraRef}
          zoomLevel={16}
          centerCoordinate={userLocation}
          animationMode="none"
        />

        <MapboxGL.UserLocation onUpdate={handleLocationUpdate} />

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

      {/* UI 정보 표시 */}
      <InfoBox>
        <Text>
          현재 위치: {userLocation[1]}, {userLocation[0]}
        </Text>
        <Text>
          조작 여부: {isUserInteraction ? '사용자 조작 중' : '자동 추적'}
        </Text>
      </InfoBox>
    </Container>
  );
}

const Container = styled.View`
  position: absolute;
`;

const InfoBox = styled.View`
  position: absolute;
  top: 100px;
  left: 10px;
  background-color: white;
  padding: 10px;
`;
