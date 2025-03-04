import {useState, useEffect} from 'react';
import {AppState} from 'react-native';
import Geolocation from 'react-native-geolocation-service';
import ForegroundService from '../utils/VIForegroundService';

const useUserLocation = () => {
  const [location, setLocation] = useState(null);
  const [error, setError] = useState(null);
  let locationInterval = null;

  useEffect(() => {
    const getLocation = () => {
      console.log('📡 getLocation 실행됨');
      Geolocation.getCurrentPosition(
        position => {
          console.log('✅ 위치 가져오기 성공:', position.coords);
          setLocation(position.coords);
          setError(null);
        },
        error => {
          console.error('❌ 위치 가져오기 실패:', error.message);
          setError(error.message);
        },
        {enableHighAccuracy: false, timeout: 9000, maximumAge: 5000},
      );
    };

    const startTracking = async () => {
      console.log('🚀 startTracking 실행됨');

      console.log('✅ 위치 권한 있음, ForegroundService 시작 시도');
      ForegroundService.start();

      getLocation();
      locationInterval = setInterval(getLocation, 10000);
    };

    startTracking();

    const appStateListener = AppState.addEventListener('change', state => {
      if (state === 'active') {
        console.log('🔄 앱이 다시 활성화됨 → ForegroundService 재시작');
        ForegroundService.start();
      }
    });

    return () => {
      if (locationInterval) clearInterval(locationInterval);
      ForegroundService.stop();
      appStateListener.remove();
    };
  }, []);

  return {location, error};
};

export default useUserLocation;
