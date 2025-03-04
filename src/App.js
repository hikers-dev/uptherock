import {SafeAreaProvider} from 'react-native-safe-area-context';
import SystemNavigationBar from 'react-native-system-navigation-bar';
import {StatusBar, Text, TextInput, PermissionsAndroid} from 'react-native';
import {createContext, useContext, useEffect, useState} from 'react';

import {getItemByString, setItemByString} from './api/AsyncStorage';
import {IS_LOGINED} from './constants/StorageKeys';
import SignUpNavigator from './navigators/SignUpNavigator';
import BottomTab from './navigators/BottomTab';
import {Linking, Platform} from 'react-native';
import {check, request, PERMISSIONS, RESULTS} from 'react-native-permissions';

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

  const requestLocationPermission = async () => {
    if (Platform.OS === 'android') {
      const granted = await PermissionsAndroid.request(
        PermissionsAndroid.PERMISSIONS.ACCESS_FINE_LOCATION,
        {
          title: '위치 권한 요청',
          message: '앱에서 위치 정보를 사용하려면 권한이 필요합니다.',
          buttonNeutral: '나중에',
          buttonNegative: '거부',
          buttonPositive: '허용',
        },
      );
      return granted === PermissionsAndroid.RESULTS.GRANTED;
    }
    return true; // iOS는 자동으로 권한 요청됨
  };
  useEffect(() => {
    requestLocationPermission();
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
