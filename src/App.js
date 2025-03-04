// modules import
import {SafeAreaProvider} from 'react-native-safe-area-context';
import SystemNavigationBar from 'react-native-system-navigation-bar';
import {createContext, useContext, useEffect, useState} from 'react';
import {
  StatusBar,
  Text,
  TextInput,
  PermissionsAndroid,
  Linking,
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
  // Text 적용 : 시스템 텍스트 크기를 무시하고 앱에서 지정한 크기를 사용함.
  Text.defaultProps = Text.defaultProps || {};
  Text.defaultProps.allowFontScaling = false;

  // TextInput 적용 : 시스템 텍스트 크기를 무시하고 앱에서 지정한 크기를 사용함.
  TextInput.defaultProps = TextInput.defaultProps || {};
  TextInput.defaultProps.allowFontScaling = false;
  // https://adjh54.tistory.com/559#1.%20App.tsx-1-4

  SystemNavigationBar.setNavigationColor('white');

  const [isLogined, setIsLogined] = useState(false);
  const [splash, setSplash] = useState(true);

  useEffect(() => {
    const fetchLogin = async () => {
      await getItemByString(IS_LOGINED).then(result =>
        setIsLogined(result == 'true'),
      );

      // just for testing sign up
      // await setItemByString(IS_LOGINED, 'false');
      // setIsLogined(false);
    };

    const requestLocationPermission = async () => {
      try {
        // 1. 포그라운드 위치 권한 요청
        const fineLocationGranted = await PermissionsAndroid.request(
          PermissionsAndroid.PERMISSIONS.ACCESS_FINE_LOCATION,
        );

        if (fineLocationGranted === PermissionsAndroid.RESULTS.GRANTED) {
          console.log('포그라운드 위치 권한 허용됨');

          // 2. Android 10(Q) 이상에서 백그라운드 위치 권한 요청
          if (Platform.Version >= 29) {
            const backgroundLocationGranted = await PermissionsAndroid.request(
              PermissionsAndroid.PERMISSIONS.ACCESS_BACKGROUND_LOCATION,
              {
                title: '백그라운드 위치 권한 요청',
                message:
                  '앱이 백그라운드에서도 위치를 추적할 수 있도록 허용해주세요.',
                buttonNeutral: '나중에',
                buttonNegative: '거부',
                buttonPositive: '허용',
              },
            );

            if (
              backgroundLocationGranted === PermissionsAndroid.RESULTS.GRANTED
            ) {
              console.log('백그라운드 위치 권한 허용됨');
            } else {
              console.log('백그라운드 위치 권한 거부됨');
              if (Platform.Version >= 30) {
                // Android 11 이상에서는 설정 앱으로 이동 유도
                console.log(
                  '설정 앱에서 직접 백그라운드 권한을 허용해야 합니다.',
                );
                Linking.openSettings();
              }
            }
          }
        } else {
          console.log('포그라운드 위치 권한 거부됨');
        }
      } catch (err) {
        console.warn(err);
      }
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
