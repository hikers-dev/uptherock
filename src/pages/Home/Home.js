import styled from 'styled-components/native';

import HeaderContainer from '../../componenets/Home/HeaderContainer';
import MapButtonsContainer from '../../componenets/Home/MapButtonsContainer';

export default function Home() {
  return (
    <Container>
      <HeaderContainer />
      <MapButtonsContainer />

      {/* <ADBox /> ? */}
    </Container>
  );
}

const Container = styled.SafeAreaView`
  display: flex;
  flex: 1;
`;
