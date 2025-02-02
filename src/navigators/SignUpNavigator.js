import {createStaticNavigation} from '@react-navigation/native';
import {createNativeStackNavigator} from '@react-navigation/native-stack';

import {SignUpScreen} from '../constants/ScreenNames';

import SignUpUI from '../pages/SignUp/SignUp';
import PhoneNumber from '../pages/SignUp/PhoneNumber';

const SignUpNavigator = createNativeStackNavigator({
  screens: {
    [SignUpScreen.START]: {
      screen: SignUpUI,
    },
    [SignUpScreen.PHONE]: {
      screen: PhoneNumber,
    },
  },
  screenOptions: {
    headerShown: false,
  },
  initialRouteName: SignUpScreen.START,
});

const Navigation = createStaticNavigation(SignUpNavigator);
export default function BottomTab() {
  return <Navigation />;
}
