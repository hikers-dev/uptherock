// src/services/ForegroundService.js
import VIForegroundService from '@voximplant/react-native-foreground-service';

const ForegroundService = {
  start: async () => {
    console.log('✅ 포그라운드 서비스 시작');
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
      title: 'Foreground Service Running',
      text: 'Tracking location in background',
      icon: 'mipmap/ic_launcher', // Android 리소스 아이콘
      priority: 2,
      sticky: true,
      button: 'Stop Tracking',
    };

    try {
      await VIForegroundService.getInstance().startService(notificationConfig);
      console.log('✅ Foreground service 시작됨');
    } catch (error) {
      console.error('Error starting foreground service:', error);
      console.error('Foreground service 시작 실패:', error);
    }
  },

  stop: async () => {
    await VIForegroundService.getInstance().stopService();
    console.log('✅ Foreground service 중지됨');
  },
};

export default ForegroundService;
