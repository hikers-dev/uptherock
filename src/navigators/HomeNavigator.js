import {createNativeStackNavigator} from '@react-navigation/native-stack';

import {HomeScreen} from '../constants/ScreenNames';

import Home from '../pages/Home/Home';
import Search from '../pages/Home/MountainSearch';
import Mountain from '../pages/Home/Mountain';
import Settings from '../pages/Home/Settings/Settings';
import Account from '../pages/Home/Settings/Account';

const HomeNavigator = createNativeStackNavigator({
  screens: {
    [HomeScreen.HOME]: {
      screen: Home,
    },
    [HomeScreen.SEARCH]: {
      screen: Search,
    },
    [HomeScreen.MOUNTAIN]: {
      screen: Mountain,
    },
    [HomeScreen.SETTINGS]: {
      screen: Settings,
    },
    [HomeScreen.ACCOUNT]: {
      screen: Account,
    },
  },
  screenOptions: {
    headerShown: false,
  },
  initialRouteName: HomeScreen.HOME,
});

export default HomeNavigator;
