import {createNativeStackNavigator} from '@react-navigation/native-stack';

import Home from './Home';
import Search from './MountainSearch';

const RootStack = createNativeStackNavigator({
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

export default RootStack;
