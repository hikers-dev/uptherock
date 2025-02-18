import React, {useState, useEffect} from 'react';
import {View, Text, StyleSheet} from 'react-native';
import Mapbox, {
  MapView,
  Camera,
  PointAnnotation,
  ShapeSource,
  LineLayer,
} from '@rnmapbox/maps';

Mapbox.setAccessToken(
  'sk.eyJ1IjoieWFob2hlaGUiLCJhIjoiY201YnlnanlvNGZzNTJrcjBkOWptNXRyMiJ9.8B0IXh-_cse8lR-PR0WgqQ',
);

const App = () => {
  // 위치 스냅, 경로
  const [snappedLocation, setSnappedLocation] = useState(null);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [routeCoordinates, setRouteCoordinates] = useState([]);
  // 거리
  const [totalDistance, setTotalDistance] = useState(0);
  // 시간
  const [startTime, setStartTime] = useState(Date.now());
  const [elapsedTime, setElapsedTime] = useState(0);
  // 완등 인증
  const [isSummitReached, setIsSummitReached] = useState(false);
  // 휴식 상태 관련
  const [isResting, setIsResting] = useState(false);
  const [restStartTime, setRestStartTime] = useState(null);
  const [restElapsedTime, setRestElapsedTime] = useState(0);
  const [recentSpeeds, setRecentSpeeds] = useState([]); // 최근 속도 추적

  // 고도 관련
  const [currentElevation, setCurrentElevation] = useState(0); // 현재 고도
  const [totalElevationGain, setTotalElevationGain] = useState(0); // 누적 고도 상승
  const [previousElevation, setPreviousElevation] = useState(0); // 이전 고도

  // 현재 날짜
  const [currentDate, setCurrentDate] = useState(new Date());

  // 칼로리
  const [caloriesBurned, setCaloriesBurned] = useState(0);

  const summitLocation = {latitude: 37.6586301, longitude: 126.9780032};

  const coordinates = [
    {latitude: 37.6588, longitude: 126.978411}, //시작 지점 한번 더 넣어주기
    {latitude: 37.6588, longitude: 126.978411},
    {latitude: 37.658842, longitude: 126.978358},
    {latitude: 37.658806, longitude: 126.978288},
    {latitude: 37.658745, longitude: 126.978218},
    {latitude: 37.658689, longitude: 126.97814},
    {latitude: 37.658664, longitude: 126.978084},
    {latitude: 37.6586301, longitude: 126.9780032},
  ];

  // 거리 계산 함수
  const calculateDistance = (coord1, coord2) => {
    const R = 6371000; // Earth's radius in meters
    const dLat = ((coord2.latitude - coord1.latitude) * Math.PI) / 180;
    const dLng = ((coord2.longitude - coord1.longitude) * Math.PI) / 180;
    const a =
      Math.sin(dLat / 2) * Math.sin(dLat / 2) +
      Math.cos((coord1.latitude * Math.PI) / 180) *
        Math.cos((coord2.latitude * Math.PI) / 180) *
        Math.sin(dLng / 2) *
        Math.sin(dLng / 2);
    const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
    return R * c; // Distance in meters
  };

  // 고도 데이터 가져오기 함수
  const fetchElevation = async (longitude, latitude) => {
    const accessToken =
      'sk.eyJ1IjoieWFob2hlaGUiLCJhIjoiY201YnlnanlvNGZzNTJrcjBkOWptNXRyMiJ9.8B0IXh-_cse8lR-PR0WgqQ';
    const url = `https://api.mapbox.com/v4/mapbox.mapbox-terrain-v2/tilequery/${longitude},${latitude}.json?layers=contour&limit=1&access_token=${accessToken}`;

    const response = await fetch(url);
    const data = await response.json();

    if (data.features && data.features.length > 0) {
      const elevation = data.features[0].properties.ele; // 고도 값
      setCurrentElevation(elevation);

      // 누적 고도 계산
      if (elevation > previousElevation) {
        setTotalElevationGain(
          prevGain => prevGain + (elevation - previousElevation),
        );
      }
      setPreviousElevation(elevation);
    }
  };

  // 휴식 여부 체크 함수
  const checkRestStatus = speed => {
    setRecentSpeeds(prevSpeeds => {
      const updatedSpeeds = [...prevSpeeds, speed].slice(-20); // 최근 20초 속도 추적
      const isBelowThreshold = updatedSpeeds.every(s => s <= 0.5); // 모두 0.5km/h 이하인지 확인

      if (isBelowThreshold && !isResting) {
        setIsResting(true);
        setRestStartTime(Date.now());
      } else if (!isBelowThreshold && isResting) {
        setIsResting(false);
        setRestElapsedTime(
          prevRest => prevRest + (Date.now() - restStartTime) / 1000,
        );
      }

      return updatedSpeeds;
    });
  };

  // 칼로리 계산 함수
  const calculateCalories = distance => {
    const weight = 70; // 체중 (kg)
    const kcalPerMeter = 0.035; // 칼로리 소모량 (kcal/m)
    setCaloriesBurned(distance * kcalPerMeter);
  };

  // 실제 기능들이 돌아가는 함수
  const mapMatching = async (prevCoord, currentCoord) => {
    const accessToken =
      'sk.eyJ1IjoieWFob2hlaGUiLCJhIjoiY201YnlnanlvNGZzNTJrcjBkOWptNXRyMiJ9.8B0IXh-_cse8lR-PR0WgqQ';
    const baseUrl = 'https://api.mapbox.com/matching/v5/mapbox/walking/';

    const coords = `${prevCoord.longitude},${prevCoord.latitude};${currentCoord.longitude},${currentCoord.latitude}`;
    const url = `${baseUrl}${coords}?access_token=${accessToken}&geometries=geojson`;

    const response = await fetch(url);
    const data = await response.json();

    // 매칭된 데이터가 있을 경우 실제 기능 실행
    if (data && data.matchings && data.matchings.length > 0) {
      const snappedCoords = data.matchings[0].geometry.coordinates;

      // 누적 거리 계산
      let segmentDistance = 0;
      for (let i = 1; i < snappedCoords.length; i++) {
        const [lng1, lat1] = snappedCoords[i - 1];
        const [lng2, lat2] = snappedCoords[i];

        segmentDistance += calculateDistance(
          {latitude: lat1, longitude: lng1},
          {latitude: lat2, longitude: lng2},
        );
      }

      setTotalDistance(prevDistance => prevDistance + segmentDistance);

      // 현재 속도 계산 및 휴식 상태 확인
      const speed = (segmentDistance / 10) * 3.6;
      checkRestStatus(speed);

      // 위치 스냅
      const newSnappedLocation = {
        latitude: snappedCoords[snappedCoords.length - 1][1],
        longitude: snappedCoords[snappedCoords.length - 1][0],
      };
      setSnappedLocation(newSnappedLocation);

      // 고도 업데이트
      await fetchElevation(
        newSnappedLocation.longitude,
        newSnappedLocation.latitude,
      );

      // 정상 여부 업데이트
      const distanceToSummit = calculateDistance(
        newSnappedLocation,
        summitLocation,
      );
      setIsSummitReached(distanceToSummit <= 100);

      // 경로 업데이트
      setRouteCoordinates(prevRoute => [...prevRoute, ...snappedCoords]);
    }
  };

  // 시간측정
  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentDate(new Date());
      if (!isResting) {
        setElapsedTime(
          (Date.now() - startTime - restElapsedTime * 1000) / 1000,
        );
        calculateCalories(totalDistance);
      }
    }, 1000);

    return () => clearInterval(interval);
  }, [startTime, restElapsedTime, isResting, totalDistance]);

  // 맵 매칭하는 함수
  useEffect(() => {
    if (currentIndex === 0) {
      const initialTimeout = setTimeout(() => {
        if (currentIndex < coordinates.length - 1) {
          const prevCoord = coordinates[currentIndex];
          const currentCoord = coordinates[currentIndex + 1];
          mapMatching(prevCoord, currentCoord);
          setCurrentIndex(prevIndex => prevIndex + 1);
        }
      }, 1000);

      return () => clearTimeout(initialTimeout);
    }

    const interval = setInterval(() => {
      if (currentIndex < coordinates.length - 1) {
        const prevCoord = coordinates[currentIndex];
        const currentCoord = coordinates[currentIndex + 1];
        mapMatching(prevCoord, currentCoord);
        setCurrentIndex(prevIndex => prevIndex + 1);
      } else {
        clearInterval(interval);
      }
    }, 10000);

    return () => clearInterval(interval);
  }, [currentIndex]);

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

        {routeCoordinates.length > 1 && (
          <ShapeSource
            id="routeSource"
            shape={{
              type: 'Feature',
              geometry: {
                type: 'LineString',
                coordinates: routeCoordinates,
              },
            }}>
            <LineLayer
              id="routeLine"
              style={{
                lineColor: '#0000FF',
                lineWidth: 4,
                lineOpacity: 0.8,
              }}
            />
          </ShapeSource>
        )}
      </MapView>

      <View style={styles.locationInfo}>
        <Text>현재 시간: {currentDate.toLocaleString()}</Text>
        {snappedLocation && (
          <Text>
            Snapped Latitude: {snappedLocation.latitude.toFixed(6)}, Longitude:{' '}
            {snappedLocation.longitude.toFixed(6)}
          </Text>
        )}
        <Text>누적 거리: {(totalDistance / 1000).toFixed(2)} km</Text>
        <Text>등산 시간: {Math.floor(elapsedTime)} 초</Text>
        <Text>휴식 시간: {Math.floor(restElapsedTime)} 초</Text>
        <Text>현재 고도: {currentElevation.toFixed(2)} m</Text>
        <Text>누적 고도 상승: {totalElevationGain.toFixed(2)} m</Text>
        <Text>
          평균 속도:{' '}
          {elapsedTime > 0
            ? ((totalDistance / elapsedTime) * 3.6).toFixed(2)
            : '0.00'}{' '}
          km/h
        </Text>
        <Text>완등 여부: {isSummitReached ? 'O' : 'X'}</Text>
        <Text>휴식 여부: {isResting ? '휴식 중' : '등산 중'}</Text>
        <Text>소모 칼로리: {caloriesBurned.toFixed(2)} kcal</Text>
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
  annotationContainer: {
    alignItems: 'center',
    justifyContent: 'center',
    width: 30,
    height: 30,
    backgroundColor: 'rgba(9, 16, 23, 0.3)',
    borderRadius: 15,
  },
  annotationDot: {
    width: 10,
    height: 10,
    backgroundColor: '#007AFF',
    borderRadius: 5,
  },
});

export default App;
