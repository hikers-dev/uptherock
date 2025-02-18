import React, {useState, useEffect} from 'react';
import {View, Text, StyleSheet, TouchableOpacity} from 'react-native';
import Mapbox, {
  MapView,
  Camera,
  PointAnnotation,
  ShapeSource,
  LineLayer,
} from '@rnmapbox/maps';

Mapbox.setAccessToken(
  'pk.eyJ1IjoiaHl1bmpvbmciLCJhIjoiY2x5bWJnOWd1MGg2NTJrb2poaGNsd3F1cSJ9.oT2Nd1d7u7UAeS7L-lovBw',
); // Mapbox API 키를 입력하세요.

const App = () => {
  // 상태 변수
  const [snappedLocation, setSnappedLocation] = useState(null);
  const [totalDistance, setTotalDistance] = useState(0);
  const [currentElevation, setCurrentElevation] = useState(0);
  const [totalElevationGain, setTotalElevationGain] = useState(0);
  const [elapsedTime, setElapsedTime] = useState(0); // 등산 시간
  const [totalTime, setTotalTime] = useState(0); // 총 시간
  const [restTime, setRestTime] = useState(0); // 휴식 시간
  const [isRunning, setIsRunning] = useState(false);
  const [isSummitReached, setIsSummitReached] = useState(false);
  const [startTime, setStartTime] = useState(null);
  const [pausedTime, setPausedTime] = useState(0);
  const [hasStarted, setHasStarted] = useState(false); // 시작 버튼 표시 여부
  const [restInterval, setRestInterval] = useState(null); // 휴식 시간 증가 interval

  // **등산 시작**
  const startHiking = () => {
    const now = Date.now();
    setIsRunning(true);
    setStartTime(now);
    setHasStarted(true); // 시작 버튼을 숨김
  };

  // **등산 정지 (휴식 시작)**
  const stopHiking = () => {
    setIsRunning(false);
    setPausedTime(Date.now()); // 정지된 시간 저장

    // 휴식 시간이 실시간으로 증가하도록 interval 시작
    const interval = setInterval(() => {
      setRestTime(prevRestTime => prevRestTime + 1);
    }, 1000);
    setRestInterval(interval);
  };

  // **등산 재개 (휴식 시간 고정)**
  const resumeHiking = () => {
    if (restInterval) {
      clearInterval(restInterval); // 휴식 시간 증가 중지
      setRestInterval(null);
    }

    setIsRunning(true);
    setElapsedTime(totalTime - restTime); // 등산 시간 = 총 시간 - 휴식 시간
  };

  // **등산 완료 (총 시간도 멈춤)**
  const finishHiking = () => {
    setIsRunning(false);
    setIsSummitReached(true);

    if (restInterval) {
      clearInterval(restInterval); // 휴식 시간 증가 중지
      setRestInterval(null);
    }
  };

  // **총 시간 업데이트 (계속 증가)**
  useEffect(() => {
    if (!hasStarted || isSummitReached) return;

    const interval = setInterval(() => {
      setTotalTime((Date.now() - startTime) / 1000);
      if (isRunning) {
        setElapsedTime((Date.now() - startTime) / 1000); // 등산 시간 = 총 시간 (정지 전)
      }
    }, 1000);

    return () => clearInterval(interval);
  }, [isRunning, hasStarted, startTime, isSummitReached]);

  return (
    <View style={{flex: 1}}>
      <MapView style={{flex: 1}} styleURL="mapbox://styles/mapbox/streets-v11">
        {snappedLocation && (
          <>
            <Camera
              centerCoordinate={[
                snappedLocation.longitude,
                snappedLocation.latitude,
              ]}
              zoomLevel={16.5}
              animationDuration={1000}
            />
            <PointAnnotation
              id="snappedLocation"
              coordinate={[
                snappedLocation.longitude,
                snappedLocation.latitude,
              ]}>
              <View style={styles.annotationContainer}>
                <View style={styles.annotationDot} />
              </View>
            </PointAnnotation>
          </>
        )}
      </MapView>

      {/* UI 패널 */}
      <View style={styles.locationInfo}>
        <Text>총 시간(휴식 포함): {Math.floor(totalTime)} 초</Text>
        <Text>등산 시간(휴식 제외): {Math.floor(elapsedTime)} 초</Text>
        <Text>휴식 시간: {Math.max(0, Math.floor(restTime))} 초</Text>
        <Text>완등 여부: {isSummitReached ? 'O' : 'X'}</Text>

        {/* 버튼 UI */}
        <View style={styles.buttonContainer}>
          {!hasStarted && (
            <TouchableOpacity style={styles.buttonStart} onPress={startHiking}>
              <Text style={styles.buttonText}>시작</Text>
            </TouchableOpacity>
          )}
          {isRunning && (
            <TouchableOpacity style={styles.buttonStop} onPress={stopHiking}>
              <Text style={styles.buttonText}>정지</Text>
            </TouchableOpacity>
          )}
          {!isRunning && hasStarted && !isSummitReached && (
            <TouchableOpacity
              style={styles.buttonResume}
              onPress={resumeHiking}>
              <Text style={styles.buttonText}>재개</Text>
            </TouchableOpacity>
          )}
          {!isRunning && hasStarted && !isSummitReached && (
            <TouchableOpacity
              style={styles.buttonFinish}
              onPress={finishHiking}>
              <Text style={styles.buttonText}>등산 완료</Text>
            </TouchableOpacity>
          )}
        </View>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  locationInfo: {
    position: 'absolute',
    bottom: 100,
    left: 20,
    right: 20,
    backgroundColor: 'rgba(255, 255, 255, 0.9)',
    padding: 15,
    borderRadius: 8,
  },
  buttonContainer: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    marginTop: 10,
  },
  buttonStart: {
    backgroundColor: '#28a745',
    padding: 10,
    borderRadius: 5,
  },
  buttonStop: {
    backgroundColor: '#dc3545',
    padding: 10,
    borderRadius: 5,
  },
  buttonResume: {
    backgroundColor: '#007bff',
    padding: 10,
    borderRadius: 5,
  },
  buttonFinish: {
    backgroundColor: '#ff9800',
    padding: 10,
    borderRadius: 5,
  },
  buttonText: {
    color: '#fff',
    fontWeight: 'bold',
  },
});

export default App;
