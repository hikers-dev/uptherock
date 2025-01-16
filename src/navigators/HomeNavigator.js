import {createNativeStackNavigator} from '@react-navigation/native-stack';

import Home from '../pages/Home/Home';
import Search from '../pages/Home/MountainSearch';
import Mountain from '../pages/Home/Mountain';

const HomeNavigator = createNativeStackNavigator({
  screens: {
    Home: {
      path: 'Home',
      screen: Home,
    },
    Search: {
      path: 'Search',
      screen: Search,
    },
    Mountain: {
      path: 'Mountain',
      screen: Mountain,
    },
  },
  screenOptions: {
    headerShown: false,
  },
  initialRouteName: 'Home',
});

export default HomeNavigator;
