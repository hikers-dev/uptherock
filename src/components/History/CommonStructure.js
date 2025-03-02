import styled from 'styled-components/native';

import Icons from '../../assets/svg';
import GlobalColor from '../../GlobalColor';
import {Text7Bold} from '../FontText';

export default function CommonStructure({head, children}) {
  return (
    <Container>
      <HeadContainer>
        <Head>{head}</Head>
        <Icons.InformationIcon />
      </HeadContainer>

      {children}
    </Container>
  );
}

const Container = styled.View`
  flex: 1;
  background-color: white;
  padding: 24px 16px 0 16px;
`;

const HeadContainer = styled.View`
  align-items: center;
  justify-content: space-between;
  flex-direction: row;
`;
const Head = styled(Text7Bold)`
  color: ${GlobalColor.GrayScale[130]};
  font-size: 20px;
  letter-spacing: -0.25px;
`;
