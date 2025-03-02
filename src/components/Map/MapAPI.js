import React, {useEffect, useRef, useState} from 'react';
import {View, Dimensions, StyleSheet, Text} from 'react-native';
import BackgroundService from 'react-native-background-actions';
import Geolocation from '@react-native-community/geolocation';
import MapboxGL from '@rnmapbox/maps';
import axios from 'axios';
import styled from 'styled-components/native';
import {
  haversine,
  calculateCaloriesBurned,
  fetchMatchedRoute,
} from '../../utils/mapUtils';
import {useMapContext} from '../../context/MapContext';
import {MapState, ModalState} from '../../constants/Map';
import {AppState} from 'react-native';
import {PowerManager} from 'react-native-device-info';
console.log('✅ MapState:', MapState);
console.log('✅ MapState.START:', MapState?.START);

const MAPBOX_ACCESS_TOKEN =
  'sk.eyJ1IjoiYWRlbmhpa2VyeiIsImEiOiJjbTdvZWZ2a2QwNjNsMmpxeTZwb2xxb2FtIn0.4rLgH2rikcXsShYwH8MjxQ';
MapboxGL.setAccessToken(MAPBOX_ACCESS_TOKEN);

const options = {
  taskName: 'Tracking',
  taskTitle: '백그라운드에서 위치 추적 중',
  taskDesc: '경로를 기록하고 있습니다.',
  taskIcon: {name: 'ic_launcher', type: 'mipmap'},
  parameters: {delay: 5000}, // 5초마다 업데이트
  forceCloseOnTaskRemoval: false,
  foregroundServiceType: 'location',
};

export default function MapAPI({
  height = Dimensions.get('window').height,
  width = Dimensions.get('window').width,
}) {
  const {
    userLocation,
    setUserLocation,
    totalDistance,
    setTotalDistance,
    state,
    modalState,
    totalAltitude,
    setTotalAltitude,
    currentAltitude,
    setCurrentAltitude,
    matchedLocationHistory,
    setMatchedLocationHistory,
    locationHistory,
    setLocationHistory,
  } = useMapContext();

  const cameraRef = useRef(null);
  const prevLocationRef = useRef(userLocation);
  const prevAltitudeRef = useRef(null);
  console.log(userLocation);
  // ✅ 백그라운드에서 실행할 위치 추적 작업

  // ✅ BackgroundService.startForeground()를 활용하여 백그라운드 유지
  const trackingTask = async taskDataArguments => {
    const {delay} = taskDataArguments;
    console.log('📌 백그라운드 위치 추적 시작!');

    if (!BackgroundService.isRunning()) {
      await BackgroundService.startForeground({
        taskTitle: '위치 추적 중',
        taskDesc: '백그라운드에서 위치 추적 실행 중',
        taskIcon: {name: 'ic_launcher', type: 'mipmap'},
        foregroundServiceType: 'location', // ✅ 추가됨
      });
    }

    while (BackgroundService.isRunning()) {
      // 위치 업데이트 예외 처리 강화
      try {
        Geolocation.getCurrentPosition(
          position => {
            const {latitude, longitude, altitude} = position.coords;
            console.log(
              `📍 위치 업데이트: ${latitude}, ${longitude}, 고도: ${altitude}`,
            );

            const newLocation = [longitude, latitude];
            const newAltitude = altitude ?? 0; // null 방지

            if (state === MapState.START || state === MapState.READY) {
              setLocationHistory(prev => [...prev, newLocation]);
            }

            if (state === MapState.START) {
              const distance =
                haversine(prevLocationRef.current, newLocation) / 1000;
              if (distance > 0.01) {
                setTotalDistance(prev => prev + distance);
              }

              const altitudeDiff =
                newAltitude - (prevAltitudeRef.current ?? newAltitude);
              if (prevAltitudeRef.current !== null && altitudeDiff > 0) {
                setTotalAltitude(prev => prev + altitudeDiff);
              }
            }

            prevLocationRef.current = newLocation;
            prevAltitudeRef.current = newAltitude;
            setCurrentAltitude(newAltitude);
            setUserLocation(newLocation);
          },
          error => console.error('❌ 위치 오류:', error),
          {enableHighAccuracy: true, timeout: 15000, maximumAge: 5000},
        );
      } catch (error) {
        console.error('❌ Geolocation 내부 오류:', error);
      }

      await new Promise(resolve => setTimeout(resolve, delay));
    }
  };

  // ✅ `MapState.START`가 되면 자동으로 트래킹 시작
  useEffect(() => {
    if (state && state === MapState.START && !BackgroundService.isRunning()) {
      console.log('🚀 트래킹 자동 시작');

      try {
        // ✅ 명확하게 `startForeground` 먼저 실행
        BackgroundService.startForeground({
          taskTitle: '위치 추적 중',
          taskDesc: '백그라운드에서 위치 추적 실행 중',
          taskIcon: {name: 'ic_launcher', type: 'mipmap'},
          foregroundServiceType: 'location',
        });

        BackgroundService.start(trackingTask, options);
      } catch (error) {
        console.error('❌ BackgroundService 실행 오류:', error);
      }
    }

    return () => {
      if (state !== MapState.START && BackgroundService.isRunning()) {
        try {
          BackgroundService.stop();
        } catch (error) {
          console.error('❌ BackgroundService 종료 오류:', error);
        }
      }
    };
  }, [state]);

  useEffect(() => {
    const subscription = AppState.addEventListener('change', nextAppState => {
      if (nextAppState === 'background') {
        console.log('🚨 앱이 백그라운드로 전환됨! 다시 포그라운드 유지');
        BackgroundService.start(trackingTask, options);
      }
    });

    return () => subscription.remove();
  }, []);

  // ✅ Map Matching 적용
  useEffect(() => {
    if (locationHistory.length > 1) {
      fetchMatchedRoute(locationHistory).then(matchedRoute => {
        if (matchedRoute) setMatchedLocationHistory(matchedRoute);
      });
    }
  }, [locationHistory]);

  // ✅ 트래킹 종료 시 서버로 데이터 전송
  useEffect(() => {
    if (modalState === ModalState.COMPLETE) {
      const sendPostRequest = async () => {
        const payload = {
          mountainName: '관악산',
          totalTime: totalDistance ? totalDistance : 0,
          distance: totalDistance || 0,
          accumulatedAltitude: totalAltitude || 0,
          currentAltitude: currentAltitude || 0,
          caloriesBurned: calculateCaloriesBurned(totalDistance),
          geoJsonCoordinates: JSON.stringify({
            type: 'LineString',
            coordinates:
              locationHistory.length > 0 ? locationHistory : [[0, 0]],
          }),
        };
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
      sendPostRequest();
    }
  }, [modalState]);

  return (
    <Container style={{height: height, width: width}}>
      <View style={{flex: 1}}>
        <MapboxGL.MapView style={styles.map}>
          <MapboxGL.Camera
            ref={cameraRef}
            zoomLevel={16}
            centerCoordinate={userLocation}
            animationMode="none"
            followUserMode="normal"
            animationDuration={0}
          />
          <MapboxGL.UserLocation visible={true} />
          {/* 원본 GPS 경로 (푸른색) */}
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

          {/* Map Matching 적용된 경로 (빨간색) */}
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

        {/* 📍 현재 위치 표시 */}
        <View style={styles.infoBox}>
          <Text style={styles.infoText}>
            📍 현재 위치: {userLocation[1]}, {userLocation[0]}
          </Text>
        </View>
      </View>
    </Container>
  );
}

const styles = StyleSheet.create({
  map: {flex: 1},
  infoBox: {
    position: 'absolute',
    top: 20,
    left: 20,
    backgroundColor: 'rgba(255, 255, 255, 0.8)',
    padding: 10,
    borderRadius: 10,
  },
  infoText: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#333',
  },
});
const Container = styled.View`
  position: absolute;
`;
