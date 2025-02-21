import styled from 'styled-components/native';
import LinearGradient from 'react-native-linear-gradient';

import GlobalColor from '../../GlobalColor';
import {Text5Medium, Text7Bold} from '../FontText';
import {useHomeContext} from '../../context/HomeContext';

export default function ThemeAdBox() {
  const {selectedFilter, filters} = useHomeContext();

  return (
    filters[selectedFilter]?.ad != null && (
      <Container onPress={() => console.log(`${filters[selectedFilter].text}`)}>
        <CustomImage source={filters[selectedFilter].ad.image} />

        <GradientContainer
          start={{x: 0, y: 0}}
          end={{x: 0, y: 1}}
          locations={[0, 0.465, 1]}
          colors={[
            'rgba(0, 0, 0, 0)',
            'rgba(0, 0, 0, 0.06)',
            'rgba(0, 0, 0, 0.3)',
          ]}>
          <TextContainer>
            {filters[selectedFilter].ad.text.map((text, index) => (
              <TEXT key={index}>{text}</TEXT>
            ))}
          </TextContainer>
        </GradientContainer>

        {/* <BottunContainer>
          <BUTTON
            onPress={() => console.log(`${filters[selectedFilter].text}`)}>
            <ButtonText>관련 게시글 보러가기</ButtonText>
          </BUTTON>
        </BottunContainer> */}
      </Container>
    )
  );
}

const Container = styled.Pressable`
  display: flex;
  margin: 12px 16px;
  height: 128px;
  overflow: hidden;
  justify-content: flex-end;

  border-radius: 12px 12px 4px 4px;
`;

const CustomImage = styled.Image`
  position: absolute;
  width: 100%;
  height: 100%;
`;

const GradientContainer = styled(LinearGradient)`
  height: 91px;

  /* background-color: linear-gradient(
    180deg,
    rgba(0, 0, 0, 0.3) 10.5%,
    rgba(0, 0, 0, 0.06) 46.5%,
    rgba(0, 0, 0, 0) 100%
  ); */
`;

const TextContainer = styled.View`
  position: absolute;
  left: 15px;
  bottom: 23px;
`;

const TEXT = styled(Text7Bold)`
  color: ${GlobalColor.white};
  font-size: 16px;
  letter-spacing: -0.2px;
`;

const BottunContainer = styled.View`
  display: flex;
  justify-content: center;
  align-items: center;
  width: 100%;
  height: 37px;

  background-color: rgba(215, 220, 229, 0.8);
`;

const BUTTON = styled.Pressable`
  display: flex;
  width: 70%;
  height: 29px;
  justify-content: center;
  align-items: center;
  gap: 6px;
  flex-shrink: 0;

  border-radius: 4px;
  background-color: ${GlobalColor.white};
`;

const ButtonText = styled(Text5Medium)`
  color: ${GlobalColor.gray120};
  font-size: 13px;
  letter-spacing: -0.162px;
`;
