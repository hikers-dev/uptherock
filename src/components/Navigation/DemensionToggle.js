import {useState, useEffect} from 'react';
import {Animated, useAnimatedValue, Easing} from 'react-native';
import styled from 'styled-components/native';

import GlobalColor from '../../GlobalColor';
import {Text7Bold} from '../FontText';

// TODO: 텍스트 색상 좀 더 자연스럽게 변경

export default function DemensionToggle() {
  const [toggle, setToggle] = useState(false);
  const slideAnim = useAnimatedValue(0);

  useEffect(() => {
    Animated.timing(slideAnim, {
      toValue: toggle ? 1 : 0,
      duration: 150,
      easing: Easing.inOut(Easing.quad),
      useNativeDriver: false,
    }).start();
  }, [toggle]);

  const translateX = slideAnim.interpolate({
    inputRange: [0, 1],
    outputRange: [0, 80],
  });

  const onToggle = () => setToggle(!toggle);

  return (
    <Container onPress={onToggle}>
      <ActiveButton style={{transform: [{translateX: translateX}]}} />
      <TowDText toggle={toggle}>2D 지도</TowDText>
      <ThreeDText toggle={toggle}>3D 지도</ThreeDText>
    </Container>
  );
}

const Container = styled.Pressable`
  display: flex;
  width: 168px;
  height: 40px;
  padding: 4px;
  align-items: center;
  justify-content: space-around;
  flex-shrink: 0;
  margin: 0 auto;
  flex-direction: row;

  border-radius: 99px;
  border: 1px solid ${GlobalColor.GrayScale[40]};
  background: ${GlobalColor.white};

  /* box-shadow */
  /* box-shadow: 0px 0px 12px 0px rgba(0, 0, 0, 0.04); */
`;

const ActiveButton = styled(Animated.View)`
  position: absolute;
  left: 4px;
  background: ${GlobalColor.GrayScale[130]};
  display: flex;
  width: 50%;
  height: 100%;
  border-radius: 99px;
`;

const CustomText = styled(Text7Bold)`
  text-align: center;
  font-size: 14px;
  letter-spacing: -0.175px;
`;

const TowDText = styled(CustomText)`
  color: ${props =>
    props.toggle ? GlobalColor.GrayScale[60] : GlobalColor.white};
`;
const ThreeDText = styled(CustomText)`
  color: ${props =>
    props.toggle ? GlobalColor.white : GlobalColor.GrayScale[60]};
`;
