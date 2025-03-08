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
import RequestService from './api/DatabaseApiController';
import {getItemByString, setItemByString} from './api/AsyncStorage';
import {
  AGE,
  HEIGHT,
  IS_LOGINED,
  NICKNAME,
  PHONE_NUMBER,
  SEX,
  WEIGHT,
} from './constants/StorageKeys';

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

      // 로그아웃
      // await setItemByString(IS_LOGINED, 'false');
      // setIsLogined(false);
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

    /** storage에 유저정보가 없을 때 실행 됨 */
    const initInfos = async () => {
      if (!isLogined) return;

      const phoneNumber = await getItemByString(PHONE_NUMBER);
      const age = await getItemByString(AGE);
      const sex = await getItemByString(SEX);
      const height = await getItemByString(HEIGHT);
      const weight = await getItemByString(WEIGHT);
      if (phoneNumber && age && sex && height && weight) return;

      console.log('initInfos');
      RequestService.userInfo(await getItemByString(NICKNAME))
        .then(async req => {
          const data = req.data;
          await setItemByString(PHONE_NUMBER, data.phoneNumber);
          await setItemByString(AGE, data.age.toString());
          await setItemByString(SEX, data.sex);
          await setItemByString(HEIGHT, data.height.toString());
          await setItemByString(WEIGHT, data.weight.toString());
        })
        .catch(err => console.log('userInfo 에러남 ㅠㅠㅠ'));
    };

    fetchLogin();
    requestLocationPermission();
    initInfos();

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
          loop
          speed={0.8}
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
