import {SafeAreaProvider} from 'react-native-safe-area-context';
import BottomTab from './componenets/BottomTab/BottomTab';

export default function App() {
  return (
    <SafeAreaProvider>
      <BottomTab />
    </SafeAreaProvider>
  );
}
