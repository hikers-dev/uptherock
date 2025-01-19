import {createNativeStackNavigator} from '@react-navigation/native-stack';

import {MapScreen} from '../constants/ScreenNames';

import Map from '../pages/Map/Map';
import Result from '../pages/Map/Result';

const MapNavigator = createNativeStackNavigator({
  screens: {
    [MapScreen.MAP]: {
      screen: Map,
    },
    [MapScreen.RESULT]: {
      screen: Result,
    },
  },
  screenOptions: {
    headerShown: false,
  },
  initialRouteName: MapScreen.MAP,
});

export default MapNavigator;
