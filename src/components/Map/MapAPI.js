import React, {useEffect, useRef} from 'react';
import {View, Dimensions, StyleSheet} from 'react-native';
import BackgroundService from 'react-native-background-actions';
import Geolocation from '@react-native-community/geolocation';
import AsyncStorage from '@react-native-async-storage/async-storage';
import MapboxGL from '@rnmapbox/maps';
import axios from 'axios';
import {
  haversine,
  calculateCaloriesBurned,
  fetchMatchedRoute,
} from '../../utils/mapUtils';
import {useMapContext} from '../../context/MapContext';
import {MapState, ModalState} from '../../constants/Map';

const MAPBOX_ACCESS_TOKEN =
  'pk.eyJ1IjoiaHl1bmpvbmciLCJhIjoiY2x5bWJnOWd1MGg2NTJrb2poaGNsd3F1cSJ9.oT2Nd1d7u7UAeS7L-lovBw';
MapboxGL.setAccessToken(MAPBOX_ACCESS_TOKEN);

const options = {
  taskName: 'Tracking',
  taskTitle: '백그라운드에서 위치 추적 중',
  taskDesc: '경로를 기록하고 있습니다.',
  taskIcon: {name: 'ic_launcher', type: 'mipmap'},
  parameters: {delay: 5000}, // 5초마다 업데이트
};

export default function MapAPI() {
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

  // ✅ 백그라운드에서 실행할 위치 추적 작업
  const trackingTask = async taskDataArguments => {
    try {
      const {delay} = taskDataArguments;
      console.log('📌 백그라운드 위치 추적 시작!');

      if (!BackgroundService.isRunning()) {
        BackgroundService.startForeground(); // 🚀 포그라운드 유지
      }

      let trackingHistory = [...locationHistory];
      while (BackgroundService.isRunning()) {
        try {
          Geolocation.getCurrentPosition(
            position => {
              const {latitude, longitude, altitude} = position.coords;
              console.log(`📍 위치 업데이트: ${latitude}, ${longitude}`);

              const newLocation = [longitude, latitude];
              trackingHistory.push(newLocation);
              setLocationHistory([...trackingHistory]); // ✅ 상태 업데이트

              // 거리 및 고도 업데이트
              if (state === MapState.START) {
                const distance =
                  haversine(prevLocationRef.current, newLocation) / 1000;
                setTotalDistance(prev => prev + distance);

                const altitudeDiff =
                  newAltitude - (prevAltitudeRef.current ?? newAltitude);
                prevAltitudeRef.current = newAltitude; // 먼저 업데이트
                if (altitudeDiff > 0) {
                  setTotalAltitude(prev => prev + altitudeDiff);
                }
              }

              AsyncStorage.setItem(
                'trackingData',
                JSON.stringify(trackingHistory),
              );
              prevLocationRef.current = newLocation;
              prevAltitudeRef.current = altitude;
              setUserLocation(newLocation);
              setCurrentAltitude(altitude);
            },
            error => {
              console.error('❌ 위치 오류:', error);
            },
            {enableHighAccuracy: true, timeout: 15000, maximumAge: 10000},
          );
        } catch (error) {
          console.error('❌ Geolocation 내부 오류:', error);
        }

        await new Promise(resolve => setTimeout(resolve, delay));
      }
    } catch (error) {
      console.error('❌ trackingTask 오류:', error);
    }
  };

  // ✅ `MapState.START`가 되면 자동으로 트래킹 시작
  useEffect(() => {
    if (state === MapState.START && !BackgroundService.isRunning()) {
      console.log('🚀 트래킹 자동 시작');
      BackgroundService.start(trackingTask, options);
    }
    return () => {
      if (state !== MapState.START && BackgroundService.isRunning()) {
        BackgroundService.stop();
      }
    };
  }, [state]);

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
    <View style={{flex: 1}}>
      <MapboxGL.MapView style={styles.map}>
        <MapboxGL.Camera
          ref={cameraRef}
          zoomLevel={14}
          centerCoordinate={userLocation}
          animationMode="none"
        />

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
    </View>
  );
}

const styles = StyleSheet.create({
  map: {flex: 1},
});
