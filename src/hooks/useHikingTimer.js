import {useEffect} from 'react';
import BackgroundTimer from 'react-native-background-timer';
import {useMapContext} from '../context/MapContext';

const useHikingTimer = () => {
  const {state, modalState, totalTime, setTotalTime, restTime, setRestTime} =
    useMapContext();

  useEffect(() => {
    let totalTimer = null; // 🔥 totalTime 증가용 타이머
    let restTimer = null; // 🔥 restTime 증가용 타이머

    console.log(
      '✅ useHikingTimer 실행됨 - state:',
      state,
      'modalState:',
      modalState,
    );

    // 🔴 모든 타이머를 종료하는 조건 (COMPLETE)
    if (modalState === 'complete') {
      console.log('🛑 타이머 정지됨 (COMPLETE)');

      BackgroundTimer.clearInterval(totalTimer);
      console.log('🛑 totalTime 타이머 정리됨');

      BackgroundTimer.clearInterval(restTimer);
      console.log('🛑 restTime 타이머 정리됨');

      BackgroundTimer.stopBackgroundTimer();
      return;
    }

    // ✅ totalTime 증가 타이머 설정 (START 상태일 때)
    if (state === 'start' && modalState !== 'complete') {
      console.log('⏳ totalTime 증가 시작');
      totalTimer = BackgroundTimer.setInterval(() => {
        setTotalTime(prev => {
          console.log('🟢 totalTime 업데이트:', prev + 1);
          return prev + 1;
        });
      }, 1000);
    }

    // ✅ restTime 증가 타이머 설정 (PAUSED 상태일 때)
    if (state === 'paused' && modalState !== 'complete') {
      console.log('⏳ restTime 증가 시작');
      restTimer = BackgroundTimer.setInterval(() => {
        setRestTime(prev => {
          console.log('🟢 restTime 업데이트:', prev + 1);
          return prev + 1;
        });
      }, 1000);
    }

    // 🔴 클린업 함수: 기존 실행 중인 타이머 정리
    return () => {
      if (totalTimer) {
        BackgroundTimer.clearInterval(totalTimer);
        console.log('🛑 totalTime 타이머 정리됨');
      }
      if (restTimer) {
        BackgroundTimer.clearInterval(restTimer);
        console.log('🛑 restTime 타이머 정리됨', modalState);
      }
      BackgroundTimer.stopBackgroundTimer();
    };
  }, [state, modalState]);

  return null;
};

export default useHikingTimer;
