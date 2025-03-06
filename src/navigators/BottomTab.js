import * as React from 'react';
import {createStaticNavigation} from '@react-navigation/native';
import {createBottomTabNavigator} from '@react-navigation/bottom-tabs';

import HomeNavigator from './HomeNavigator';
import {HistoryNavigator} from './HistoryNavigators';
import MapNavigator from './MapNavigator';
import UpTheRockPage from '../pages/UpTheRock';
import ComunityPage from '../pages/Comunity';

import Icons from '../assets/svg';

const Tabs = createBottomTabNavigator({
  screens: {
    HomeNavigator: {
      screen: HomeNavigator,
      options: {
        tabBarLabel: '홈',
        // tabBarBadge: 4,
        tabBarIcon: ({focused}) => <Icons.TabHomeIcon focused={focused} />,
      },
    },
    HistoryNavigator: {
      screen: HistoryNavigator,
      options: {
        tabBarLabel: '기록',
        tabBarIcon: ({focused}) => <Icons.TabHistoryIcon focused={focused} />,
      },
    },
    MapNavigator: {
      screen: MapNavigator,
      options: {
        tabBarLabel: '등산하기',
        tabBarIcon: ({focused}) => (
          <Icons.TabNavigationIcon focused={focused} />
        ),
      },
    },
    UpTheRock: {
      screen: UpTheRockPage,
      options: {
        tabBarLabel: '오르락월드',
        tabBarIcon: ({focused}) => <Icons.TabUpTheRockIcon focused={focused} />,
      },
    },
    Profile: {
      screen: ComunityPage,
      options: {
        tabBarLabel: '나의 한마디',
        tabBarIcon: ({focused}) => <Icons.TabComunityIcon focused={focused} />,
      },
    },
  },
  screenOptions: {
    tabBarActiveTintColor: GlobalColor.Main.main,
    tabBarInactiveTintColor: GlobalColor.GrayScale[50],
    tabBarLabelStyle: {
      fontSize: 12,
      fontWeight: 400,
      fontStyle: 'normal',
      fontFamily: 'Pretendard-Regular',
    },
    tabBarStyle: {
      height: 54,
    },
    headerShown: false,
  },
  initialRouteName: 'HomeNavigator',
});

const Navigation = createStaticNavigation(Tabs);
export default function BottomTab() {
  return <Navigation />;
}
