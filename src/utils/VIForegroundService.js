// src/services/ForegroundService.js
import VIForegroundService from '@voximplant/react-native-foreground-service';

const ForegroundService = {
  start: async () => {
    const channelConfig = {
      id: 'default',
      name: 'Foreground Service Channel',
      description: 'Tracks user location',
      enableVibration: false,
      importance: 2,
    };

    await VIForegroundService.createNotificationChannel(channelConfig);

    const notificationConfig = {
      channelId: 'default',
      id: 1,
      title: 'Foreground Service Running',
      text: 'Tracking location in background',
      icon: 'mipmap/ic_launcher', // Android 리소스 아이콘
      priority: 1,
      sticky: true,
      button: 'Stop Tracking',
    };

    try {
      await VIForegroundService.startService(notificationConfig);
    } catch (error) {
      console.error('Error starting foreground service:', error);
    }
  },

  stop: async () => {
    await VIForegroundService.stopService();
  },
};

export default ForegroundService;
