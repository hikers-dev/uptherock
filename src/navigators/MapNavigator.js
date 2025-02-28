import {createNativeStackNavigator} from '@react-navigation/native-stack';

import {MapScreen} from '../constants/ScreenNames';

import Map from '../pages/Map/Map';
import Result from '../pages/Map/Result';
import Review from '../pages/Map/Review';

const MapNavigator = createNativeStackNavigator({
  screens: {
    [MapScreen.MAP]: {
      screen: Map,
    },
    [MapScreen.RESULT]: {
      screen: Result,
    },
    [MapScreen.REVIEW]: {
      screen: Review,
    },
  },
  screenOptions: {
    headerShown: false,
  },
  initialRouteName: MapScreen.RESULT,
});

export default MapNavigator;
