import {useEffect, useRef} from 'react';
import ForegroundService from '../utils/ForegroundService';
import {useMapContext} from '../context/MapContext';
import {DeviceEventEmitter} from 'react-native';
import {MapState} from '../constants/Map'; // ✅ MapState 가져오기

const useUserLocation = () => {
  const {
    userLocation,
    setUserLocation,
    setTotalAltitude,
    setTotalDistance,
    totalDistance,
    totalAltitude,
    currentAltitude,
    setCurrentAltitude,
    locationHistory,
    setLocationHistory,
    state,
    totalTime,
    setAverageSpeed,
  } = useMapContext();

  const isForegroundServiceRunning = useRef(false);
  const isTrackingStarted = useRef(false); // ✅ 등산 시작 여부 저장

  useEffect(() => {
    ForegroundService.start();
    isForegroundServiceRunning.current = true;

    const locationUpdateSubscription = DeviceEventEmitter.addListener(
      'locationUpdate',
      ({currentLocation, currentAltitude}) => {
        setUserLocation(currentLocation);
        setCurrentAltitude(currentAltitude);
      },
    );

    const hikingDataUpdateSubscription = DeviceEventEmitter.addListener(
      'hikingDataUpdate',
      ({locationHistory, totalDistance, totalAltitude}) => {
        // ✅ 등산 시작 시점에 기존 데이터 초기화
        if (state === MapState.START && !isTrackingStarted.current) {
          console.log('🚀 등산 시작! 기존 데이터 초기화');
          setLocationHistory([]); // ✅ 기존 위치 기록 초기화
          setTotalDistance(0); // ✅ 이동 거리 초기화
          setTotalAltitude(0); // ✅ 누적 고도 초기화
          isTrackingStarted.current = true; // ✅ 초기화 수행 완료
        }

        // ✅ 등산이 시작된 이후에만 데이터 반영
        if (isTrackingStarted.current) {
          console.log('🏔 등산 중 - 데이터 업데이트');
          setLocationHistory(locationHistory);
          setTotalDistance(totalDistance);
          setTotalAltitude(totalAltitude);

          // ✅ 평균 속도 계산
          if (totalTime > 0) {
            setAverageSpeed(totalDistance / totalTime);
          }
        } else {
          console.log('🛑 등산 시작 전 - 데이터 무시');
          console.log(isTrackingStarted.current);
        }
      },
    );

    return () => {
      console.log('🛑 ForegroundService 정리 중...');
      ForegroundService.stop();
      locationUpdateSubscription.remove();
      hikingDataUpdateSubscription.remove();
    };
  }, [state, userLocation, totalTime]); // ✅ mapState가 변경될 때마다 실행

  return {
    userLocation,
    currentAltitude,
    locationHistory,
    totalAltitude,
    totalDistance,
  };
};

export default useUserLocation;
