import React, {useEffect, useRef, useState} from 'react';
import {View, Dimensions, StyleSheet, Text} from 'react-native';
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
import useHikingTimer from '../../hooks/useHikingTimer';
console.log('✅ MapState:', MapState);
console.log('✅ MapState.START:', MapState?.START);

const MAPBOX_ACCESS_TOKEN =
  'sk.eyJ1IjoiYWRlbmhpa2VyeiIsImEiOiJjbTdvZWZ2a2QwNjNsMmpxeTZwb2xxb2FtIn0.4rLgH2rikcXsShYwH8MjxQ';
MapboxGL.setAccessToken(MAPBOX_ACCESS_TOKEN);
export default function MapAPI({
  height = Dimensions.get('window').height,
  width = Dimensions.get('window').width,
}) {
  useHikingTimer();
  const {
    userLocation,
    setUserLocation,
    totalDistance,
    setTotalDistance,
    state,
    modalState,
    totalAltitude,
    totalTime,
    setTotalAltitude,
    currentAltitude,
    setCurrentAltitude,
    matchedLocationHistory,
    setMatchedLocationHistory,
    locationHistory,
    setLocationHistory,
    averAverageSpeed,
  } = useMapContext();

  const cameraRef = useRef(null);
  console.log(userLocation);

  // ✅ 트래킹 종료 시 서버로 데이터 전송
  useEffect(() => {
    if (modalState === ModalState.COMPLETE) {
      const sendPostRequest = async () => {
        const payload = {
          mountainName: '관악산',
          totalTime: totalTime || 0,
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

          {/* Map Matching 적용된 경로 (빨간색)
          {matchedLocationHistory.length > 1 && (
            <MapboxGL.ShapeSource
              id="matchedRoute"
              shape={{type: 'LineString', coordinates: matchedLocationHistory}}>
              <MapboxGL.LineLayer
                id="matchedLineLayer"
                style={{lineColor: 'red', lineWidth: 3}}
              />
            </MapboxGL.ShapeSource>
          )} */}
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
