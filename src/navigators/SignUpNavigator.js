import {createStaticNavigation} from '@react-navigation/native';
import {createNativeStackNavigator} from '@react-navigation/native-stack';

import {SignUpScreen} from '../constants/ScreenNames';
import {SignUpProvider} from '../context/SignUpContext';

import SignUpUI from '../pages/SignUp/SignUp';
import PhoneNumber from '../pages/SignUp/PhoneNumber';
import Certify from '../pages/SignUp/Certify';
import Birth from '../pages/SignUp/Birth';
import Health from '../pages/SignUp/Health';
import Gender from '../pages/SignUp/Gender';
import NickName from '../pages/SignUp/NickName';
import Contract from '../pages/SignUp/Contract';
import LastScreen from '../pages/SignUp/LastScreen';

const SignUpNavigator = createNativeStackNavigator({
  screens: {
    [SignUpScreen.START]: {
      screen: SignUpUI,
    },
    [SignUpScreen.PHONE]: {
      screen: PhoneNumber,
    },
    [SignUpScreen.CERTIFY]: {
      screen: Certify,
    },
    [SignUpScreen.BIRTH]: {
      screen: Birth,
    },
    [SignUpScreen.HEALTH]: {
      screen: Health,
    },
    [SignUpScreen.GENDER]: {
      screen: Gender,
    },
    [SignUpScreen.NICKNAME]: {
      screen: NickName,
    },
    [SignUpScreen.CONTRACT]: {
      screen: Contract,
    },
    [SignUpScreen.LAST]: {
      screen: LastScreen,
    },
  },
  screenOptions: {
    headerShown: false,
  },
  initialRouteName: SignUpScreen.START,
});

const Navigation = createStaticNavigation(SignUpNavigator);
export default function SignUpPages() {
  return (
    <SignUpProvider>
      <Navigation />
    </SignUpProvider>
  );
}
