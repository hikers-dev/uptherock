import styled from 'styled-components/native';
import CommonStructure from '../../components/History/CommonStructure';

import GlobalColor from '../../GlobalColor';

export default function Histories() {
  return (
    <CommonStructure head={'등산 히스토리'}>
      <Container></Container>
    </CommonStructure>
  );
}

const Container = styled.View`
  padding: 0 16px;
`;
