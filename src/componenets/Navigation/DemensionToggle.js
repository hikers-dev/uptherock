import {Touchable} from 'react-native';
import styled from 'styled-components/native';
import {Text5Medium, Text7Bold} from '../FontText';
import GlobalColor from '../../GlobalColor';

export default function DemensionToggle() {
  const onToggle = () => {
    console.log('MapToggle');
  };

  return (
    <Container onPress={onToggle}>
      {/* 버튼을 눌렀을 때 활성화 된 게 옆으로 움직이게 */}
      <TwoDButton>
        <TowDText>2D 지도</TowDText>
      </TwoDButton>
      <ThreeDButton>
        <ThreeDText>3D 지도</ThreeDText>
      </ThreeDButton>
    </Container>
  );
}

const Container = styled.Pressable`
  display: flex;
  width: 168px;
  height: 40px;
  padding: 4px;
  align-items: flex-start;
  flex-shrink: 0;
  margin: 0 auto;
  flex-direction: row;

  border-radius: 99px;
  border: 1px solid ${GlobalColor.GrayScale[40]};
  background: ${GlobalColor.white};

  /* box-shadow */
  /* box-shadow: 0px 0px 12px 0px rgba(0, 0, 0, 0.04); */
`;

const CustomButton = styled.View`
  display: flex;
  padding: 0px 16px;
  justify-content: center;
  align-items: center;
  gap: 4px;
  flex: 1 0 0;
  align-self: stretch;
  border-radius: 99px;
`;

const TwoDButton = styled(CustomButton)`
  background: ${GlobalColor.GrayScale[130]};
`;

const ThreeDButton = styled(CustomButton)`
  background: ${GlobalColor.white};
`;

const CustomText = styled(Text7Bold)`
  text-align: center;
  font-size: 14px;
  letter-spacing: -0.175px;
`;

const TowDText = styled(CustomText)`
  color: ${GlobalColor.white};
`;
const ThreeDText = styled(CustomText)`
  color: ${GlobalColor.GrayScale[60]};
`;
