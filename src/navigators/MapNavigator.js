import {createNativeStackNavigator} from '@react-navigation/native-stack';

import Map from '../pages/Map/Map';

const MapNavigator = createNativeStackNavigator({
  screens: {
    Map: {
      path: 'Map',
      screen: Map,
    },
  },
  screenOptions: {
    headerShown: false,
  },
  initialRouteName: 'Map',
});

export default MapNavigator;
