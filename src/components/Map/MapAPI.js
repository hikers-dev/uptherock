import React, {useEffect, useState} from 'react';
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
  let regionChangeTimeout = null;
  const {
    userLocation,
    locationHistory,
    isUserInteracting,
    isUserFollowing,
    setIsUserFollowing,
    cameraRef,
    mapType,
  } = useMapContext();
  const [heading, setHeading] = React.useState(0);

  // 🛠 locationHistory 유효성 검사 후, 좌표 변환
  const validLocationHistory = Array.isArray(locationHistory)
    ? locationHistory
        .filter(coord => Array.isArray(coord) && coord.length === 2)
        .map(coord => [coord[1], coord[0]]) // longitude, latitude 순서 변환(맵박스에서는 반대로 사용)
    : [];

  useEffect(() => {
    if (isUserFollowing) {
      console.log('사용자 위치로 이동 및 자동추적');
    }
  }, [isUserFollowing]);

  return (
    <Container style={{height, width}}>
      <View style={{flex: 1}}>
        <MapboxGL.MapView
          onRegionWillChange={() => {
            if (regionChangeTimeout) {
              clearTimeout(regionChangeTimeout);
            }
            regionChangeTimeout = setTimeout(() => {
              console.log('사용자가 지도 조작함');
              setIsUserFollowing(false);
            }, 1000);
          }}
          style={styles.map}
          styleURL={MapboxGL.StyleURL.Street}>
          {/* 🏔 3D Terrain(지형) 추가 */}
          <MapboxGL.Terrain sourceID="mapbox-dem" style={{exaggeration: 1.5}} />

          {/* 🏙 3D 건물 스타일 적용 */}
          <MapboxGL.RasterDemSource
            id="mapbox-dem"
            url="mapbox://mapbox.mapbox-terrain-dem-v1"
            tileSize={512}
            maxzoom={14}
          />

          <MapboxGL.FillExtrusionLayer
            id="3d-buildings"
            sourceID="composite"
            sourceLayerID="building"
            style={{
              fillExtrusionColor: '#aaa',
              fillExtrusionHeight: ['get', 'height'],
              fillExtrusionBase: ['get', 'min_height'],
              fillExtrusionOpacity: 0.6,
            }}
            existing={true}
          />
          {/* ✅ 사용자 위치 + 방향 업데이트 */}
          {userLocation && userLocation.length === 2 && (
            <MapboxGL.Camera
              ref={cameraRef}
              zoomLevel={isUserFollowing ? 16 : undefined}
              pitch={mapType ? 60 : 0}
              centerCoordinate={
                isUserFollowing ? [userLocation[1], userLocation[0]] : undefined
              }
              heading={isUserFollowing ? heading : undefined}
              animationMode="none"
              followUserMode="course"
              animationDuration={0}
            />
          )}
          <MapboxGL.UserLocation
            visible={true}
            onUpdate={location => {
              if (location && location.coords.heading !== null) {
                setHeading(location.coords.heading); // ✅ 방향 업데이트
              }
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
