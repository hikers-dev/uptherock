import {createNativeStackNavigator} from '@react-navigation/native-stack';

import {HomeScreen} from '../constants/ScreenNames';

import Home from '../pages/Home/Home';
import Search from '../pages/Home/MountainSearch';
import Mountain from '../pages/Home/Mountain';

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
  },
  screenOptions: {
    headerShown: false,
  },
  initialRouteName: HomeScreen.HOME,
});

export default HomeNavigator;
