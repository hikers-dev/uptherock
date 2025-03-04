import {useState, useEffect} from 'react';
import Geolocation from 'react-native-geolocation-service';
import ForegroundService from '../utils/VIForegroundService';

const useCurrentLocation = () => {
  const [location, setLocation] = useState(null);
  const [error, setError] = useState(null);
  let locationInterval = null;

  useEffect(() => {
    const getLocation = () => {
      Geolocation.getCurrentPosition(
        position => {
          setLocation(position.coords);
          setError(null);
        },
        error => {
          setError(error.message);
        },
        {enableHighAccuracy: true, timeout: 9000, maximumAge: 10000},
      );
    };

    const startTracking = async () => {
      const hasPermission = await requestLocationPermission();
      if (!hasPermission) {
        setError('위치 권한이 없습니다.');
        return;
      }

      // ✅ 포그라운드 서비스 시작
      ForegroundService.start();

      // ✅ 최초 위치 업데이트
      getLocation();

      // ✅ 10초마다 위치 업데이트 (setInterval 사용)
      locationInterval = setInterval(getLocation, 10000);
    };

    startTracking();

    return () => {
      if (locationInterval) clearInterval(locationInterval);
      ForegroundService.stop();
    };
  }, []);

  return {location, error};
};

export default useUserLocation;
