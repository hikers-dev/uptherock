import * as React from 'react';
import {createStaticNavigation} from '@react-navigation/native';
import {createBottomTabNavigator} from '@react-navigation/bottom-tabs';

import HomePage from '../../pages/Home';
import HistoryPage from '../../pages/History';
import NavigationPage from '../../pages/Navigation';
import UpTheRockPage from '../../pages/UpTheRock';
import ProfilePage from '../../pages/Profile';

import {
  TabHistoryIcon,
  TabHomeIcon,
  TabNavigationIcon,
  TabProfileIcon,
  TabUpTheRockIcon,
} from './Icons';

const Tabs = createBottomTabNavigator({
  screens: {
    Home: {
      screen: HomePage,
      options: {
        title: '홈',
        // tabBarBadge: 4,
        tabBarIcon: ({focused}) => <TabHomeIcon focused={focused} />,
      },
    },
    History: {
      screen: HistoryPage,
      options: {
        title: '기록',
        tabBarIcon: ({focused}) => <TabHistoryIcon focused={focused} />,
      },
    },
    Navigation: {
      screen: NavigationPage,
      options: {
        title: '등산하기',
        tabBarIcon: ({focused}) => <TabNavigationIcon focused={focused} />,
      },
    },
    UpTheRock: {
      screen: UpTheRockPage,
      options: {
        title: '오르락월드',
        tabBarIcon: ({focused}) => <TabUpTheRockIcon focused={focused} />,
      },
    },
    Profile: {
      screen: ProfilePage,
      options: {
        title: '마이페이지',
        tabBarIcon: ({focused}) => <TabProfileIcon focused={focused} />,
      },
    },
  },
  screenOptions: {
    tabBarActiveTintColor: '#5AC563',
    tabBarLabelStyle: {
      fontSize: 12,
      fontWeight: 400,
      fontStyle: 'normal',
      fontFamily: 'Pretendard-Regular',
    },
    tabBarStyle: {
      height: 54,
    },
  },
});

const Navigation = createStaticNavigation(Tabs);
export default function BottomTab() {
  return <Navigation />;
}
