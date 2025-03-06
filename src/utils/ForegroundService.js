import VIForegroundService from '@voximplant/react-native-foreground-service';
import Geolocation from 'react-native-geolocation-service';
import {DeviceEventEmitter} from 'react-native';
import {calculateDistance} from './hikingUtils';

let locationHistory = [];
let currentLocation = null;
let currentAltitude = null;
let totalDistance = 0;
let totalAltitude = 0;
let watchID = null;

const ForegroundService = {
  start: async () => {
    console.log('🔹 ForegroundService.start() 호출됨');

    if (await VIForegroundService.getInstance().isServiceRunning()) {
      console.log('⚠️ Foreground service 이미 실행 중');
      return;
    }

    const channelConfig = {
      id: 'default',
      name: 'Foreground Service Channel',
      description: 'Tracks user location',
      enableVibration: false,
      importance: 4,
    };

    await VIForegroundService.getInstance().createNotificationChannel(
      channelConfig,
    );
    console.log('✅ Foreground service 알림 채널 생성됨');

    const notificationConfig = {
      channelId: 'default',
      id: 1,
      title: '오르락이 실행중 입니다',
      text: '백그라운드에서 위치 정보를 수집하고 있습니다.',
      icon: 'mipmap/ic_launcher',
      priority: 2,
      sticky: true,
      button: '위치 추적 중지',
      buttonOnPress: () => {
        ForegroundService.stop();
      },
    };

    try {
      await VIForegroundService.getInstance().startService(notificationConfig);
      console.log('✅ Foreground service 시작됨');

      ForegroundService.startTracking();
    } catch (error) {
      console.error('❌ Foreground service 시작 실패:', error);
    }
  },

  stop: async () => {
    console.log('🔹 ForegroundService.stop() 호출됨');

    if (watchID) {
      Geolocation.clearWatch(watchID);
      watchID = null;
      console.log('🛑 위치 추적 중지됨');
    }

    await VIForegroundService.getInstance().stopService();
    console.log('✅ Foreground service 중지됨');
  },

  startTracking: () => {
    console.log('🔹 ForegroundService.startTracking() 호출됨');

    if (watchID) {
      console.log('⚠️ 이미 위치 추적 중입니다.');
      return;
    }

    watchID = Geolocation.watchPosition(
      position => {
        const {latitude, longitude, altitude} = position.coords;
        console.log(
          '📍 위치 업데이트:',
          latitude,
          longitude,
          '고도:',
          altitude,
        );

        if (currentLocation) {
          const distance = calculateDistance(
            currentLocation[0],
            currentLocation[1],
            latitude,
            longitude,
          );

          if (distance > 0.5) {
            totalDistance += distance;
          }
        }

        if (
          currentAltitude !== null &&
          altitude !== null &&
          altitude > currentAltitude
        ) {
          totalAltitude += altitude - currentAltitude;
        }

        currentLocation = [latitude, longitude];
        currentAltitude = altitude;
        locationHistory.push(currentLocation);

        DeviceEventEmitter.emit('locationUpdate', {
          currentLocation,
          currentAltitude,
        });

        DeviceEventEmitter.emit('hikingDataUpdate', {
          locationHistory,
          totalDistance,
          totalAltitude,
        });

        console.log('📍 이동 거리:', totalDistance.toFixed(2), 'm');
        console.log('🏔 누적 고도:', totalAltitude.toFixed(2), 'm');
      },
      error => {
        console.error('❌ 위치 가져오기 실패:', error);
      },
      {
        enableHighAccuracy: true,
        distanceFilter: 3,
        interval: 3000,
        fastestInterval: 2000,
      },
    );
  },
};

export default ForegroundService;
