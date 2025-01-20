import {useSafeAreaInsets} from 'react-native-safe-area-context';
import styled from 'styled-components/native';

import HeaderContainer from '../../components/Home/HeaderContainer';
import MapButtonsContainer from '../../components/Home/MapButtonsContainer';
import ThemeAdBox from '../../components/Home/ThemeAdBox';
import {HomeProvider} from '../../context/HomeContext';

function Home() {
  const insets = useSafeAreaInsets();

  return (
    <Container
      style={{
        paddingTop: insets.top,
        paddingRight: insets.right,
        paddingBottom: insets.bottom,
        paddingLeft: insets.left,
      }}>
      <HeaderContainer />
      <MapButtonsContainer />

      <AlignBottom>
        <ThemeAdBox />
      </AlignBottom>
    </Container>
  );
}

export default function Wrapper() {
  return (
    <HomeProvider>
      <Home />
    </HomeProvider>
  );
}

const Container = styled.View`
  display: flex;
  flex: 1;
  background: ${GlobalColor.white};
`;

const AlignBottom = styled.View`
  flex: 1;
  justify-content: flex-end;
`;
