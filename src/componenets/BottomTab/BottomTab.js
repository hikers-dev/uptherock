import * as React from 'react';
import {createStaticNavigation} from '@react-navigation/native';
import {createBottomTabNavigator} from '@react-navigation/bottom-tabs';

import HomeNavigator from '../../pages/Home/HomeNavigator';
import HistoryPage from '../../pages/History';
import NavigationPage from '../../pages/Navigation';
import UpTheRockPage from '../../pages/UpTheRock';
import ProfilePage from '../../pages/Profile';

import Icons from '../../assets/svg';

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
    History: {
      screen: HistoryPage,
      options: {
        tabBarLabel: '기록',
        tabBarIcon: ({focused}) => <Icons.TabHistoryIcon focused={focused} />,
      },
    },
    Navigation: {
      screen: NavigationPage,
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
      screen: ProfilePage,
      options: {
        tabBarLabel: '마이페이지',
        tabBarIcon: ({focused}) => <Icons.TabProfileIcon focused={focused} />,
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
