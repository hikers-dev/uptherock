import {useCallback, useEffect, useMemo, useState} from 'react';
import {Animated, Easing, PanResponder, useAnimatedValue} from 'react-native';
import styled from 'styled-components/native';

import {useResultContext} from '../../context/ResultContext';
import Icons from '../../assets/svg';

export default function StarRating({setValue}) {
  const {setScrollAble} = useResultContext();
  const [ViewPosX, setViewPosX] = useState(0);
  const [starRatingWidth, setStarRatingWidth] = useState(0);
  const step = useMemo(() => starRatingWidth / 5, [starRatingWidth]);
  const [panX, setPanX] = useState(0);
  const AnimatedX = useAnimatedValue(0);

  useEffect(() => {
    Animated.timing(AnimatedX, {
      toValue: panX,
      duration: 150,
      easing: Easing.inOut(Easing.quad),
      useNativeDriver: false,
    }).start();
  }, [panX]);

  const translateX = AnimatedX.interpolate({
    inputRange: [0, 5],
    outputRange: [0, starRatingWidth],
    extrapolate: 'clamp',
  });

  const panResponders = useMemo(
    () =>
      PanResponder.create({
        onStartShouldSetPanResponder: () => true,
        onMoveShouldSetPanResponder: () => false,
        onPanResponderTerminationRequest: () => false,
        onPanResponderGrant: (event, gestureState) => {
          setScrollAble(false);
          // 사용자의 초기 터치 위치 + 이동 위치 - View의 x 위치
          setPanX(
            Math.floor((gestureState.x0 + gestureState.dx - ViewPosX) / step),
          );
        },
        onPanResponderMove: (event, gestureState) => {
          setPanX(
            Math.floor((gestureState.x0 + gestureState.dx - ViewPosX) / step),
          );
        },
        onPanResponderRelease: (event, gestureState) => {
          setPanX(
            Math.floor((gestureState.x0 + gestureState.dx - ViewPosX) / step),
          );

          setScrollAble(true);
        },
        onPanResponderTerminate: (event, gestureState) => {
          setPanX(
            Math.floor((gestureState.x0 + gestureState.dx - ViewPosX) / step),
          );

          setScrollAble(true);
        },
        onShouldBlockNativeResponder: (evt, gestureState) => {
          return false;
        },
      }),
    [ViewPosX, starRatingWidth],
  );

  const ContainerOnLayout = useCallback(e => {
    // position x 계산
    const {x} = e.nativeEvent.layout;
    setViewPosX(x);
  }, []);

  const StarsContainerOnLayout = useCallback(e => {
    // 별들 width 계산
    const {width} = e.nativeEvent.layout;
    setStarRatingWidth(width);
  }, []);

  return (
    <Container onLayout={ContainerOnLayout}>
      <WhiteBackground
        pointerEvents={'none'}
        style={{width: starRatingWidth, height: 25, position: 'absolute'}}
      />
      <AnimatedView
        pointerEvents={'none'}
        style={{width: translateX, height: 25, position: 'absolute'}}
      />
      <StarsContainer
        onLayout={StarsContainerOnLayout}
        {...panResponders.panHandlers}>
        <Icons.InvisibleStarIcon size={25} />
        <Icons.InvisibleStarIcon size={25} />
        <Icons.InvisibleStarIcon size={25} />
        <Icons.InvisibleStarIcon size={25} />
        <Icons.InvisibleStarIcon size={25} />
      </StarsContainer>
    </Container>
  );
}

const Container = styled.View``;
const StarsContainer = styled.View`
  align-items: center;
  flex-direction: row;
  /* gap: 7px; */
`;
const AnimatedView = styled(Animated.View)``;
const WhiteBackground = styled.View`
  background-color: ${GlobalColor.GrayScale[50]};
`;
