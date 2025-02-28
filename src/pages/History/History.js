import {useSafeAreaInsets} from 'react-native-safe-area-context';
import styled from 'styled-components/native';

import {HistoryProvider} from '../../context/HistoryContext';
import {Text7Bold} from '../../components/FontText';
import GlobalColor from '../../GlobalColor';

import {HistoryTopNavigator} from '../../navigators/HistoryNavigators';
import Profile from '../../components/History/Profile';

export default function History() {
  const insets = useSafeAreaInsets();

  return (
    <HistoryProvider>
      <Container
        style={{
          paddingTop: insets.top,
          paddingRight: insets.right,
          paddingBottom: insets.bottom,
          paddingLeft: insets.left,
        }}>
        <Head>내 기록</Head>

        <Profile />

        <HistoryTopNavigator />
      </Container>
    </HistoryProvider>
  );
}

const Container = styled.View`
  background-color: white;
  flex: 1;
`;
const Head = styled(Text7Bold)`
  background-color: white;
  color: ${GlobalColor.GrayScale[130]};
  font-size: 20px;
  letter-spacing: -0.25px;
  padding: 24px;
`;
