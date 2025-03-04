import {useState, useEffect} from 'react';
import Geolocation from 'react-native-geolocation-service';

const useCurrentLocation = () => {
  const [location, setLocation] = useState(null);
  const [error, setError] = useState(null);

  useEffect(() => {
    let locationInterval;

    const getLocation = () => {
      Geolocation.getCurrentPosition(
        position => {
          if (position && position.coords) {
            setLocation(position.coords); // ✅ 좌표가 있을 때만 업데이트
          } else {
            setLocation({latitude: 0, longitude: 0}); // ✅ 기본 좌표 설정 (예: 0, 0)
          }
          setError(null);
        },
        error => {
          setLocation(null); // ❌ 기존 방식: null 값 설정 → 문제 발생 가능
          setError(error.message);
        },
        {enableHighAccuracy: true, timeout: 9000, maximumAge: 10000},
      );
    };

    // 최초 1회 실행
    getLocation();

    // 10초마다 위치 가져오기
    locationInterval = setInterval(() => {
      getLocation();
    }, 10000); // 10000ms = 10초

    // 컴포넌트가 언마운트될 때 `clearInterval`로 정리
    return () => {
      clearInterval(locationInterval);
    };
  }, []);

  return {location, error};
};

export default useCurrentLocation;
