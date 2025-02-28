import {useSafeAreaInsets} from 'react-native-safe-area-context';
import styled from 'styled-components/native';
import WriteReview from '../../components/Result/WriteReview';
import {GreenButton, WhiteButton} from '../../components/Buttons';
import {Text7Bold} from '../../components/FontText';
import GlobalColor from '../../GlobalColor';

export default function Review() {
  const insets = useSafeAreaInsets();

  return (
    <Container
      style={{
        paddingTop: insets.top + 13,
        paddingRight: insets.right + 16,
        paddingBottom: insets.bottom,
        paddingLeft: insets.left + 16,
      }}>
      <WriteReview />

      <ButtonContainer>
        {/* <TempButton onPress={() => console.log('show review temprary storage')}>
          <TempText>임시저장</TempText>
        </TempButton> */}

        <GreenButton
          onPress={() => console.log('Do save and return to result page')}
          style={{height: 48, flex: 1}}
          weight={7}
          size={16}>
          작성
        </GreenButton>
      </ButtonContainer>
    </Container>
  );
}

const Container = styled.View`
  flex: 1;
  background: ${GlobalColor.GrayScale[20]};
  gap: 13px;
`;

const ButtonContainer = styled.View`
  flex-direction: row;
  gap: 10px;
`;
const TempButton = styled.Pressable`
  flex: 1;
  display: flex;
  align-items: center;
  justify-content: center;
  height: 48px;
  border-radius: 8px;
  background-color: ${GlobalColor.white};
`;
const TempText = styled(Text7Bold)`
  color: ${GlobalColor.GrayScale[100]};
  font-size: 16px;
`;
