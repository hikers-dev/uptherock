import {useSafeAreaInsets} from 'react-native-safe-area-context';
import styled from 'styled-components/native';

import HeaderContainer from '../../componenets/Home/HeaderContainer';
import MapButtonsContainer from '../../componenets/Home/MapButtonsContainer';
import ThemeAdBox from '../../componenets/Home/ThemeAdBox';

export default function Home() {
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

const Container = styled.View`
  display: flex;
  flex: 1;
`;

const AlignBottom = styled.View`
  flex: 1;
  justify-content: flex-end;
`;
