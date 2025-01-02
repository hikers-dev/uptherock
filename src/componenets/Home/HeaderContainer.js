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
  padding: 12px 16px;
  align-items: center;
  gap: 16px;
  background: ${GlobalColor.white};
`;
