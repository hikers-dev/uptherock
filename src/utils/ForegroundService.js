import VIForegroundService from '@voximplant/react-native-foreground-service';
import Geolocation from 'react-native-geolocation-service';
import {DeviceEventEmitter} from 'react-native';
import {calculateDistance} from './hikingUtils';

let locationHistory = [];
let currentLocation = [];
let currentAltitude = null;
let totalDistance = 0;
let totalAltitude = 0;
let trackingInterval = null;
let watchID = null;

const ForegroundService = {
  start: async () => {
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
    if (trackingInterval) {
      clearInterval(trackingInterval);
      trackingInterval = null;
    }

    await VIForegroundService.getInstance().stopService();
    console.log('✅ Foreground service 중지됨');
  },
  startTracking: () => {
    if (watchID) {
      console.log('⚠️ 이미 위치 추적 중입니다.');
      return;
    }

    watchID = Geolocation.watchPosition(
      position => {
        const {latitude, longitude, altitude} = position.coords;
        console.log('📍 위치 업데이트 (백그라운드 포함):', latitude, longitude);

        if (currentLocation.length === 2) {
          // ✅ 위치 유효성 검사 추가
          const distance = calculateDistance(
            currentLocation[0],
            currentLocation[1],
            latitude,
            longitude,
          );
          totalDistance += distance;
          if (currentAltitude !== null && altitude > currentAltitude) {
            totalAltitude += altitude - currentAltitude;
          }
        }

        currentLocation = [latitude, longitude]; // ✅ 위치 갱신
        currentAltitude = altitude; // ✅ 고도 갱신
        locationHistory.push(currentLocation);
        console.log('📍 locationHistory:', locationHistory);

        DeviceEventEmitter.emit('locationUpdate', {
          currentLocation, // ✅ currentLocation 추가
          currentAltitude,
        });

        DeviceEventEmitter.emit('hikingDataUpdate', {
          locationHistory,
          totalDistance,
          totalAltitude,
        });
      },
      error => {
        console.error('❌ 위치 가져오기 실패:', error);
      },
      {
        enableHighAccuracy: true,
        distanceFilter: 5,
        interval: 5000,
        fastestInterval: 2000,
      },
    );
  },
};

export default ForegroundService;
