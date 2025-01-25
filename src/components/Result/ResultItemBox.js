import styled from 'styled-components/native';

import Icons from '../../assets/svg';
import GlobalColor from '../../GlobalColor';
import {Text7Bold} from '../FontText';

export default function ResultItemBox({
  title,
  course = false,
  info = false,
  children,
}) {
  return (
    <Container>
      <HeadContainer>
        <TextContainer>
          <TitleText>{title}</TitleText>
          {course && <CourseText>{course}</CourseText>}
        </TextContainer>
        {info && (
          <InfoButton>
            <Icons.InformationIcon />
          </InfoButton>
        )}
      </HeadContainer>
      {children}
    </Container>
  );
}

const Container = styled.View`
  width: 100%;
  padding: 16px;
  padding-top: 20px;
  border-radius: 16px;
  background: ${GlobalColor.white};
  gap: 20px;
`;

const HeadContainer = styled.View`
  display: flex;
  flex-direction: row;
  align-items: center;
  justify-content: space-between;
`;

const TextContainer = styled.View`
  display: flex;
  flex-direction: row;
  align-items: center;
  gap: 8px;
`;
const TitleText = styled(Text7Bold)`
  color: ${GlobalColor.GrayScale[130]};
  font-size: 18px;
  letter-spacing: -0.225px;
`;
const CourseText = styled(Text7Bold)`
  color: ${GlobalColor.Main.main};
  font-size: 15px;
  letter-spacing: -0.187px;
`;

const InfoButton = styled.Pressable``;
