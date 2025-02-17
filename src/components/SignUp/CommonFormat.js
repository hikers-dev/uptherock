import {useSafeAreaInsets} from 'react-native-safe-area-context';
import styled from 'styled-components/native';

import GlobalColor from '../../GlobalColor';

import HeaderBox from '../HeaderBox';
import {Text5Medium, Text7Bold} from '../FontText';

export default function CommonFormat({
  title,
  subTitle,
  header = true,
  children,
}) {
  const insets = useSafeAreaInsets();

  return (
    <Container
      style={{
        paddingTop: insets.top,
        paddingRight: insets.right,
        paddingBottom: insets.bottom,
        paddingLeft: insets.left,
      }}>
      {header ? <HeaderBox /> : <Blank />}
      <ContentContainer>
        <TextContainer>
          <Title>{title}</Title>
          <SubTitle>{subTitle}</SubTitle>
        </TextContainer>
        {children}
      </ContentContainer>
    </Container>
  );
}

const Container = styled.View`
  flex: 1;
  background-color: ${GlobalColor.white};
`;
const Blank = styled.View`
  height: 60px;
`;
const ContentContainer = styled.View`
  flex: 1;
  padding: 0 20px;
`;

const TextContainer = styled.View`
  gap: 14px;
  margin-bottom: 30px;
`;
const Title = styled(Text7Bold)`
  color: ${GlobalColor.GrayScale[125]};
  font-size: 23px;
`;
const SubTitle = styled(Text5Medium)`
  color: ${GlobalColor.GrayScale[105]};
  font-size: 14.3px;
`;
