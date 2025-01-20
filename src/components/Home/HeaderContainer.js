import styled from 'styled-components/native';

import GlobalColor from '../../GlobalColor';

import Header from './Header';
import AdvertiseBox from './AdvertiseBox';

export default function HeaderContainer() {
  return (
    <Container>
      <Header />
      <AdvertiseBox />
    </Container>
  );
}

const Container = styled.View`
  display: flex;
  padding: 0 16px;
  padding-bottom: 16px;
  align-items: center;
`;
