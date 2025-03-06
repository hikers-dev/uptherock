import React, {useEffect} from 'react';
import {View, Dimensions, StyleSheet, Text} from 'react-native';
import MapboxGL from '@rnmapbox/maps';
import styled from 'styled-components/native';

import {useMapContext} from '../../context/MapContext';
import {MapState} from '../../constants/Map';
import useHikingTimer from '../../hooks/useHikingTimer';
import useUserLocation from '../../hooks/useUserLocation';

// Mapbox Access Token 설정
const MAPBOX_ACCESS_TOKEN =
  'sk.eyJ1IjoiYWRlbmhpa2VyeiIsImEiOiJjbTdvZWZ2a2QwNjNsMmpxeTZwb2xxb2FtIn0.4rLgH2rikcXsShYwH8MjxQ';
MapboxGL.setAccessToken(MAPBOX_ACCESS_TOKEN);

export default function MapAPI({
  height = Dimensions.get('window').height,
  width = Dimensions.get('window').width,
}) {
  useHikingTimer();
  useUserLocation();

  const {
    userLocation,
    locationHistory,
    currentAltitude,
    totalAltitude,
    totalDistance,
  } = useMapContext();

  // 🛠 locationHistory 유효성 검사 후, 좌표 변환
  const validLocationHistory = Array.isArray(locationHistory)
    ? locationHistory
        .filter(coord => Array.isArray(coord) && coord.length === 2)
        .map(coord => [coord[1], coord[0]]) // longitude, latitude 순서 변환
    : [];

  useEffect(() => {
    console.log('📍 userLocation:', userLocation);
    console.log('📍 locationHistory:', locationHistory);
  }, [userLocation, locationHistory]);

  return (
    <Container style={{height, width}}>
      <View style={{flex: 1}}>
        <MapboxGL.MapView style={styles.map}>
          {userLocation && userLocation.length === 2 && (
            <MapboxGL.Camera
              zoomLevel={16}
              centerCoordinate={[userLocation[1], userLocation[0]]}
              animationMode="none"
              followUserMode="normal"
              animationDuration={0}
            />
          )}

          <MapboxGL.UserLocation
            visible={true}
            onUpdate={location => {
              console.log('📌 실시간 위치 업데이트:', location.coords);
            }}
          />

          {/* 🛠 locationHistory가 2개 이상의 좌표를 포함할 때만 렌더링 */}
          {validLocationHistory.length > 1 && (
            <MapboxGL.ShapeSource
              id="originalRoute"
              shape={{
                type: 'LineString',
                coordinates: validLocationHistory,
              }}>
              <MapboxGL.LineLayer
                id="originalLineLayer"
                style={{lineColor: 'blue', lineWidth: 3}}
              />
            </MapboxGL.ShapeSource>
          )}
        </MapboxGL.MapView>

        {/* 📍 현재 위치 표시 */}
        <View style={styles.infoBox}>
          <Text style={styles.infoText}>
            📍 현재 위치: {userLocation ? userLocation.join(', ') : 'N/A'}
            {'\n'}🗻 현재 고도: {currentAltitude ?? 'N/A'}m{'\n'}📈 누적 고도:{' '}
            {totalAltitude ?? 'N/A'}m{'\n'}🚶 이동 거리:{' '}
            {totalDistance?.toFixed(2) ?? '0.00'}km
          </Text>
        </View>
      </View>
    </Container>
  );
}

// 스타일 정의
const styles = StyleSheet.create({
  map: {flex: 1},
  infoBox: {
    position: 'absolute',
    top: 200,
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
