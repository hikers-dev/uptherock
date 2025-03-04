// modules import
import {SafeAreaProvider} from 'react-native-safe-area-context';
import SystemNavigationBar from 'react-native-system-navigation-bar';
import {createContext, useContext, useEffect, useState} from 'react';
import {
  StatusBar,
  Text,
  TextInput,
  PermissionsAndroid,
  Platform,
} from 'react-native';
import {check, request, PERMISSIONS, RESULTS} from 'react-native-permissions';
import LottieView from 'lottie-react-native';

// local modules?
import {getItemByString} from './api/AsyncStorage';
import {IS_LOGINED} from './constants/StorageKeys';

// componenets, navigators
import SignUpNavigator from './navigators/SignUpNavigator';
import BottomTab from './navigators/BottomTab';

const AppContext = createContext();

export default function App() {
  // 시스템 텍스트 크기 무시 설정
  Text.defaultProps = Text.defaultProps || {};
  Text.defaultProps.allowFontScaling = false;

  TextInput.defaultProps = TextInput.defaultProps || {};
  TextInput.defaultProps.allowFontScaling = false;

  SystemNavigationBar.setNavigationColor('white');

  const [isLogined, setIsLogined] = useState(false);
  const [splash, setSplash] = useState(true);

  useEffect(() => {
    const fetchLogin = async () => {
      const result = await getItemByString(IS_LOGINED);
      setIsLogined(result === 'true');
    };

    const requestLocationPermission = async () => {
      if (Platform.OS === 'android') {
        try {
          const permissions = [
            PermissionsAndroid.PERMISSIONS.ACCESS_FINE_LOCATION,
            PermissionsAndroid.PERMISSIONS.ACCESS_COARSE_LOCATION,
            PermissionsAndroid.PERMISSIONS.ACCESS_BACKGROUND_LOCATION,
          ];

          // ✅ Android 9(API 28) 이상일 경우 Foreground Service 권한 추가
          if (
            parseInt(Platform.Version, 10) >= 28 &&
            PermissionsAndroid.PERMISSIONS.FOREGROUND_SERVICE
          ) {
            permissions.push(PermissionsAndroid.PERMISSIONS.FOREGROUND_SERVICE);
          }

          // ✅ Android 13(API 33) 이상일 경우 POST_NOTIFICATIONS 추가
          if (parseInt(Platform.Version, 10) >= 33) {
            permissions.push(PermissionsAndroid.PERMISSIONS.POST_NOTIFICATIONS);
          }

          const granted = await PermissionsAndroid.requestMultiple(permissions);
          console.log('🔍 권한 요청 결과:', granted);

          return (
            granted[PermissionsAndroid.PERMISSIONS.ACCESS_FINE_LOCATION] ===
              PermissionsAndroid.RESULTS.GRANTED &&
            granted[PermissionsAndroid.PERMISSIONS.ACCESS_COARSE_LOCATION] ===
              PermissionsAndroid.RESULTS.GRANTED &&
            granted[
              PermissionsAndroid.PERMISSIONS.ACCESS_BACKGROUND_LOCATION
            ] === PermissionsAndroid.RESULTS.GRANTED &&
            (parseInt(Platform.Version, 10) < 28 ||
              (PermissionsAndroid.PERMISSIONS.FOREGROUND_SERVICE &&
                granted[PermissionsAndroid.PERMISSIONS.FOREGROUND_SERVICE] ===
                  PermissionsAndroid.RESULTS.GRANTED)) &&
            (parseInt(Platform.Version, 10) < 33 ||
              granted[PermissionsAndroid.PERMISSIONS.POST_NOTIFICATIONS] ===
                PermissionsAndroid.RESULTS.GRANTED)
          );
        } catch (err) {
          console.warn('❌ 권한 요청 실패:', err);
          return false;
        }
      }
      return true;
    };

    fetchLogin();
    requestLocationPermission();
    setTimeout(() => {
      setSplash(false);
    }, 2000);
  }, []);

  return (
    <SafeAreaProvider>
      <StatusBar
        animated={true}
        translucent={true}
        backgroundColor="transparent"
        barStyle="dark-content"
      />
      {splash ? (
        <LottieView
          style={{width: '100%', height: '100%'}}
          source={require('@/assets/animations/splash.json')}
          autoPlay
          loop={false}
        />
      ) : (
        <AppContext.Provider value={{isLogined, setIsLogined}}>
          {isLogined ? <BottomTab /> : <SignUpNavigator />}
        </AppContext.Provider>
      )}
    </SafeAreaProvider>
  );
}

export function useAppContext() {
  return useContext(AppContext);
}
