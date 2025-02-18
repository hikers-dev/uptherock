//위치권한 허용, 현위치 받아오기

import React, {useState, useEffect} from 'react';
import {View, Text, StyleSheet, PermissionsAndroid} from 'react-native';
import Mapbox, {MapView, Camera, LocationPuck} from '@rnmapbox/maps';

Mapbox.setAccessToken(
  'pk.eyJ1IjoiaHl1bmpvbmciLCJhIjoiY2x5bWJnOWd1MGg2NTJrb2poaGNsd3F1cSJ9.oT2Nd1d7u7UAeS7L-lovBw',
);

const App = () => {
  const [location, setLocation] = useState({latitude: 0, longitude: 0});
  useEffect(() => {
    const getLocalMountain = async () => {
      try {
        const response = await fetch('https://api.name');
        const data = await response.json();
        console.log(data);
      } catch (error) {
        console.error(error);
      }
    };
    getLocalMountain();
  }, []);

  useEffect(() => {
    const requestLocationPermission = async () => {
      try {
        const granted = await PermissionsAndroid.request(
          PermissionsAndroid.PERMISSIONS.ACCESS_FINE_LOCATION,
          {
            title: '위치 권한 요청',
            message: '이 앱이 위치 정보를 사용하려면 권한이 필요합니다.',
            buttonNeutral: '나중에',
            buttonNegative: '거부',
            buttonPositive: '허용',
          },
        );
        if (granted === PermissionsAndroid.RESULTS.GRANTED) {
          console.log('위치 권한 허용됨');
          try {
            const location =
              await Mapbox.locationManager.getLastKnownLocation();
            if (location) {
              setLocation({
                latitude: location.coords.latitude,
                longitude: location.coords.longitude,
              });
              console.log(
                '현재 위치:',
                location.coords.latitude,
                location.coords.longitude,
              );
            } else {
              console.log('위치 정보를 가져올 수 없습니다.');
            }
          } catch (error) {
            console.error('위치 정보 오류:', error);
          }
        } else {
          console.log('위치 권한 거부됨');
        }
      } catch (err) {
        console.warn(err);
      }
    };

    requestLocationPermission();
  }, []);

  return (
    <View style={{flex: 1}}>
      <MapView style={{flex: 1}} styleURL="mapbox://styles/mapbox/streets-v11">
        <Camera followZoomLevel={14.5} followUserLocation />
        <LocationPuck
          puckBearingEnabled
          puckBearing="heading"
          pulsing={{isEnabled: true}}
        />
      </MapView>

      <View style={styles.locationInfo}>
        {location.latitude !== 0 ? (
          <Text>
            Latitude: {location.latitude.toFixed(6)}, Longitude:{' '}
            {location.longitude.toFixed(6)}
          </Text>
        ) : (
          <Text>위치 정보를 가져오는 중... </Text>
        )}
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  locationInfo: {
    position: 'absolute',
    bottom: 20,
    left: 20,
    backgroundColor: 'rgba(255, 255, 255, 0.8)',
    padding: 10,
    borderRadius: 8,
  },
});

export default App;
