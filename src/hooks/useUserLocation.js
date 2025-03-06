import {useEffect, useRef} from 'react';
import ForegroundService from '../utils/ForegroundService';
import {useMapContext} from '../context/MapContext';
import {DeviceEventEmitter} from 'react-native';
import {MapState} from '../constants/Map';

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
  const isTrackingStarted = useRef(false);

  /** 🔹 **앱 실행 즉시 ForegroundService 시작** */
  useEffect(() => {
    if (!isForegroundServiceRunning.current) {
      console.log('🚀 ForegroundService 즉시 시작');
      ForegroundService.start();
      ForegroundService.startTracking();
      isForegroundServiceRunning.current = true;
    }

    const locationUpdateSubscription = DeviceEventEmitter.addListener(
      'locationUpdate',
      ({currentLocation, currentAltitude}) => {
        console.log('📍 위치 업데이트 이벤트 수신');
        setUserLocation(currentLocation);
        setCurrentAltitude(currentAltitude);
      },
    );

    return () => {
      console.log('🛑 ForegroundService 정리 중...');
      locationUpdateSubscription.remove();
    };
  }, []); // ✅ 최초 실행 시 한 번만 실행

  /** 🔹 **state === START일 때만 이동 거리 및 누적 고도 업데이트** */
  useEffect(() => {
    console.log('🔄 useUserLocation useEffect 실행됨 - 현재 state:', state);

    if (state === MapState.START && !isTrackingStarted.current) {
      console.log('🚀 등산 시작! 기존 데이터 초기화 중...');

      // ✅ 1. 즉시 초기화
      setTotalDistance(0);
      setTotalAltitude(0);
      setLocationHistory([]);

      console.log(
        '⏳ 초기화 적용됨 - 거리:',
        totalDistance,
        '고도:',
        totalAltitude,
      );

      // ✅ 2. React 상태 반영 후 플래그 설정
      setTimeout(() => {
        isTrackingStarted.current = true;
        console.log('✅ 등산 트래킹 시작!');
      }, 10); // 한 프레임 뒤 실행하여 상태 업데이트를 반영
    }

    const hikingDataUpdateSubscription = DeviceEventEmitter.addListener(
      'hikingDataUpdate',
      ({locationHistory, totalDistance, totalAltitude}) => {
        if (isTrackingStarted.current) {
          console.log('🏔 등산 중 - 데이터 업데이트');
          setLocationHistory(locationHistory);
          setTotalDistance(totalDistance);
          setTotalAltitude(totalAltitude);

          if (totalTime > 0) {
            setAverageSpeed(totalDistance / totalTime);
          }
        }
      },
    );

    return () => {
      if (state === MapState.PAUSED) {
        ForegroundService.stop();
        isForegroundServiceRunning.current = false;
        isTrackingStarted.current = false; // ✅ 등산 종료 시 트래킹 초기화
      }

      hikingDataUpdateSubscription.remove();
    };
  }, [state, totalTime]);

  return {
    userLocation,
    currentAltitude,
    locationHistory,
    totalAltitude,
    totalDistance,
  };
};

export default useUserLocation;
