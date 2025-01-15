import {createNativeStackNavigator} from '@react-navigation/native-stack';

import Home from '../pages/Home/Home';
import Search from '../pages/Home/MountainSearch';

const HomeNavigator = createNativeStackNavigator({
  screens: {
    Home: {
      path: 'Home',
      screen: Home,
    },
    Search: {
      path: 'Search',
      screen: Search,
      options: {
        headerShown: false,
      },
    },
  },
  screenOptions: {
    headerShown: false,
  },
  initialRouteName: 'Home',
});

export default HomeNavigator;
