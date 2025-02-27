import {SafeAreaProvider} from 'react-native-safe-area-context';
import SystemNavigationBar from 'react-native-system-navigation-bar';
import {StatusBar, Text, TextInput, PermissionsAndroid} from 'react-native';
import {createContext, useContext, useEffect, useState} from 'react';

import {getItemByString, setItemByString} from './api/AsyncStorage';
import {IS_LOGINED} from './constants/StorageKeys';
import SignUpNavigator from './navigators/SignUpNavigator';
import BottomTab from './navigators/BottomTab';
import {Linking} from 'react-native';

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

  useEffect(() => {
    const fetchLogin = async () => {
      await getItemByString(IS_LOGINED).then(result =>
        setIsLogined(result == 'true'),
      );

      // just for testing sign up
      // await setItemByString(IS_LOGINED, 'false');
      // setIsLogined(false);
    };
    fetchLogin();
  }, []);

  useEffect(() => {
    const requestLocationPermission = async () => {
      try {
        const granted = await PermissionsAndroid.request(
          PermissionsAndroid.PERMISSIONS.ACCESS_FINE_LOCATION,
        );
        if (granted === PermissionsAndroid.RESULTS.GRANTED) {
          console.log('위치 정보 허용됨');
        } else {
          console.log('위치 정보 거부됨');
        }
      } catch (err) {
        console.warn(err);
      }
    };
    requestLocationPermission();
  }, []);

  useEffect(() => {
    const requestBatteryOptimization = async () => {
      try {
        RNAndroidLocationEnabler.promptForEnableLocationIfNeeded({
          interval: 10000,
          fastInterval: 5000,
        })
          .then(() => {
            console.log('✅ 위치 서비스 활성화됨');
          })
          .catch(err => {
            console.error('❌ 위치 서비스 활성화 실패:', err);
          });

        Linking.openSettings(); // 사용자에게 배터리 최적화 설정 해제 요청
      } catch (error) {
        console.error('❌ 배터리 최적화 요청 실패:', error);
      }
    };
    requestBatteryOptimization();
  }, []);
  return (
    <SafeAreaProvider>
      <StatusBar
        animated={true}
        translucent={true}
        backgroundColor="transparent"
        barStyle="dark-content"
      />
      <AppContext.Provider value={{isLogined, setIsLogined}}>
        {isLogined ? <BottomTab /> : <SignUpNavigator />}
      </AppContext.Provider>
    </SafeAreaProvider>
  );
}

export function useAppContext() {
  return useContext(AppContext);
}
