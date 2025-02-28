// utils/timeUtils.js

import {useEffect} from 'react';
import {useMapContext} from '../context/MapContext';
import {MapState, ModalState} from '../constants/Map';

// 📌 `useInterval` 훅 (주기적으로 실행되는 로직)
export function useInterval(callback, delay) {
  useEffect(() => {
    if (delay === null) return;
    const interval = setInterval(callback, delay);
    return () => clearInterval(interval);
  }, [callback, delay]);
}

// 📌 시간 포맷 변환 (밀리초 → HH:MM:SS)
export const formatTime = ms => {
  const seconds = Math.floor((ms / 1000) % 60);
  const minutes = Math.floor((ms / (1000 * 60)) % 60);
  const hours = Math.floor((ms / (1000 * 60 * 60)) % 24);
  const pad = num => (num < 10 ? `0${num}` : num);
  return `${pad(hours)}:${pad(minutes)}:${pad(seconds)}`;
};

// 📌 현재 시간 포맷 (예: '2024-02-26 14:30:00' 형태로 변환)
export const formatCurrentTime = () => {
  const now = new Date();
  const year = now.getFullYear();
  const month = String(now.getMonth() + 1).padStart(2, '0');
  const day = String(now.getDate()).padStart(2, '0');
  const hours = String(now.getHours()).padStart(2, '0');
  const minutes = String(now.getMinutes()).padStart(2, '0');
  const seconds = String(now.getSeconds()).padStart(2, '0');

  return `${year}-${month}-${day} ${hours}:${minutes}:${seconds}`;
};

// 📌 등산 시간, 휴식 시간, 평균 속도를 자동으로 업데이트하는 함수
export function useTrackingTime() {
  const {
    state,
    modalState,
    totalTime,
    setTotalTime,
    restTime,
    setRestTime,
    totalDistance,
    setaverageSpeed,
  } = useMapContext();

  // ✅ 등산 시간 증가
  useInterval(
    () => {
      setTotalTime(prev => prev + 1000);
    },
    state === MapState.START && modalState !== ModalState.COMPLETE
      ? 1000
      : null,
  );

  // ✅ 휴식 시간 증가
  useInterval(
    () => {
      setRestTime(prev => prev + 1000);
    },
    state === MapState.PAUSED && modalState !== ModalState.COMPLETE
      ? 1000
      : null,
  );

  // ✅ 평균 속도 업데이트
  useInterval(
    () => {
      if (state === MapState.START) {
        setaverageSpeed(totalDistance / ((totalTime - restTime) / 3600000));
      }
    },
    state === MapState.START ? 1000 : null,
  );
}
