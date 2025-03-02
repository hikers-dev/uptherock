import {SafeAreaProvider} from 'react-native-safe-area-context';
import SystemNavigationBar from 'react-native-system-navigation-bar';
import {
  StatusBar,
  Text,
  TextInput,
  PermissionsAndroid,
  Alert,
} from 'react-native';
import {createContext, useContext, useEffect, useState} from 'react';

import {getItemByString, setItemByString} from './api/AsyncStorage';
import {IS_LOGINED} from './constants/StorageKeys';
import SignUpNavigator from './navigators/SignUpNavigator';
import BottomTab from './navigators/BottomTab';
import {Linking, Platform} from 'react-native';

const AppContext = createContext();

export default function App() {
  // 시스템 텍스트 크기 무시 설정
  Text.defaultProps = Text.defaultProps || {};
  Text.defaultProps.allowFontScaling = false;
  TextInput.defaultProps = TextInput.defaultProps || {};
  TextInput.defaultProps.allowFontScaling = false;

  SystemNavigationBar.setNavigationColor('white');

  const [isLogined, setIsLogined] = useState(false);

  useEffect(() => {
    const fetchLogin = async () => {
      await getItemByString(IS_LOGINED).then(result =>
        setIsLogined(result === 'true'),
      );
    };
    fetchLogin();
  }, []);

  useEffect(() => {
    const requestLocationPermission = async () => {
      try {
        // 1️⃣ 포그라운드 위치 권한 요청
        const fineLocationGranted = await PermissionsAndroid.request(
          PermissionsAndroid.PERMISSIONS.ACCESS_FINE_LOCATION,
          {
            title: '위치 권한 요청',
            message: '앱이 위치 정보를 사용하려면 권한이 필요합니다.',
            buttonNeutral: '나중에',
            buttonNegative: '거부',
            buttonPositive: '허용',
          },
        );

        if (fineLocationGranted === PermissionsAndroid.RESULTS.GRANTED) {
          console.log('✅ 포그라운드 위치 권한 허용됨');

          // 2️⃣ Android 10(Q) 이상에서 백그라운드 위치 권한 요청
          if (Platform.Version >= 29) {
            const backgroundLocationGranted = await PermissionsAndroid.request(
              PermissionsAndroid.PERMISSIONS.ACCESS_BACKGROUND_LOCATION,
              {
                title: '백그라운드 위치 권한 요청',
                message:
                  '앱이 백그라운드에서도 위치를 추적하려면 "항상 허용"을 선택해주세요.',
                buttonNeutral: '나중에',
                buttonNegative: '거부',
                buttonPositive: '허용',
              },
            );

            if (
              backgroundLocationGranted === PermissionsAndroid.RESULTS.GRANTED
            ) {
              console.log('✅ 백그라운드 위치 권한 허용됨');
            } else {
              console.log('❌ 백그라운드 위치 권한 거부됨');

              // 3️⃣ Android 11+에서는 설정으로 이동해야 함
              if (Platform.Version >= 30) {
                Alert.alert(
                  '백그라운드 위치 권한 필요',
                  '앱이 백그라운드에서도 위치를 추적하려면 설정에서 "항상 허용"을 선택해주세요.',
                  [
                    {
                      text: '설정으로 이동',
                      onPress: () => Linking.openSettings(),
                    },
                  ],
                );
              }
            }
          }
        } else {
          console.log('❌ 포그라운드 위치 권한 거부됨');
          Alert.alert(
            '위치 권한 필요',
            '앱이 정상적으로 동작하려면 위치 권한이 필요합니다.\n설정에서 권한을 활성화해주세요.',
            [{text: '설정으로 이동', onPress: () => Linking.openSettings()}],
          );
        }
      } catch (err) {
        console.error('🚨 위치 권한 요청 중 오류 발생:', err);
      }
    };

    requestLocationPermission();
  }, []);
  const requestNotificationPermission = async () => {
    if (Platform.OS === 'android' && Platform.Version >= 33) {
      const granted = await PermissionsAndroid.request(
        PermissionsAndroid.PERMISSIONS.POST_NOTIFICATIONS,
      );
      if (granted === PermissionsAndroid.RESULTS.GRANTED) {
        console.log('✅ 알림 권한 허용됨');
      } else {
        console.log('❌ 알림 권한 거부됨');
      }
    }
  };
  useEffect(() => {
    requestNotificationPermission();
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
