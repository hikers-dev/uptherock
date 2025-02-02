import {SafeAreaProvider} from 'react-native-safe-area-context';
import {StatusBar} from 'react-native';
import {useState} from 'react';

import SignUpNavigator from './navigators/SignUpNavigator';
import BottomTab from './navigators/BottomTab';

export default function App() {
  const [isLogined, setIsLogined] = useState(false);

  return (
    <SafeAreaProvider>
      <StatusBar
        animated={true}
        translucent={true}
        backgroundColor="transparent"
        barStyle="dark-content"
      />
      {isLogined ? <BottomTab /> : <SignUpNavigator />}
    </SafeAreaProvider>
  );
}
