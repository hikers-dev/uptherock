import {createNativeStackNavigator} from '@react-navigation/native-stack';

import {HistoryScreen} from '../constants/ScreenNames';

import History from '../pages/History/History';
import Detail from '../pages/History/Detail';
import Info from '../pages/History/Info';
import Badge from '../pages/History/Badge';
import Histories from '../pages/History/Histories';
import {createMaterialTopTabNavigator} from '@react-navigation/material-top-tabs';
import GlobalColor from '../GlobalColor';

export const HistoryNavigator = createNativeStackNavigator({
  screens: {
    [HistoryScreen.HISTORY]: History,
    [HistoryScreen.DETAIL]: Detail,
  },
  screenOptions: {
    headerShown: false,
  },
  initialRouteName: HistoryScreen.HISTORY,
});

/** 컴포넌트처럼 사용하기위해 Dynamic 방식 이용 */
const Tab = createMaterialTopTabNavigator();
export function HistoryTopNavigator() {
  return (
    <Tab.Navigator
      initialRouteName={HistoryScreen.INFO}
      screenOptions={{
        tabBarActiveTintColor: GlobalColor.GrayScale.main,
        tabBarInactiveTintColor: GlobalColor.GrayScale[55],
        tabBarLabelStyle: {
          fontFamily: 'Pretendard-Bold',
          fontSize: 16,
          fontStyle: 'normal',
          fontWeight: 700,
          letterSpacing: -0.2,
        },
        tabBarStyle: {
          shadowOpacity: 0,
          elevation: 0,
          borderBottomColor: GlobalColor.GrayScale[30],
          borderBottomWidth: 1,
        },
        tabBarIndicatorStyle: {
          backgroundColor: GlobalColor.GrayScale.main,
          height: 1,
        },
      }}>
      <Tab.Screen
        name={HistoryScreen.INFO}
        component={Info}
        options={{tabBarLabel: '분석 개요'}}
      />
      <Tab.Screen
        name={HistoryScreen.BADGE}
        component={Badge}
        options={{tabBarLabel: '완등 배지'}}
      />
      <Tab.Screen
        name={HistoryScreen.HISTORIES}
        component={Histories}
        options={{tabBarLabel: '등산 기록'}}
      />
    </Tab.Navigator>
  );
}
