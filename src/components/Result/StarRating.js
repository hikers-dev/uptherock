import {useCallback, useEffect, useMemo, useState} from 'react';
import {PanResponder} from 'react-native';
import styled from 'styled-components/native';

import {useResultContext} from '../../context/ResultContext';
import Icons from '../../assets/svg';
import Animated, {
  Extrapolation,
  interpolate,
  useAnimatedStyle,
  useSharedValue,
  withTiming,
} from 'react-native-reanimated';
import GlobalColor from '../../GlobalColor';

export default function StarRating({setValue, initStar, setInit}) {
  const {setScrollAble} = useResultContext();
  const [ViewPosX, setViewPosX] = useState(0);
  const [starRatingWidth, setStarRatingWidth] = useState(0);
  const step = useMemo(() => 140 / 5, []);
  const panX = useSharedValue(0);

  useEffect(() => {
    panX.value = initStar;

    setTimeout(() => {
      setInit(true);
    }, 1000);
  }, [initStar]);

  const animatedStyle = useAnimatedStyle(() => ({
    width: interpolate(
      panX.value,
      [0, 5],
      [0, starRatingWidth],
      Extrapolation.CLAMP,
    ),
  }));

  const panResponders = useMemo(
    () =>
      PanResponder.create({
        onStartShouldSetPanResponder: () => true,
        onMoveShouldSetPanResponder: () => false,
        onPanResponderTerminationRequest: () => false,
        onPanResponderGrant: (event, gestureState) => {
          setScrollAble(false);
          // 사용자의 초기 터치 위치 + 이동 위치 - View의 x 위치
          const rate = Math.floor(
            (gestureState.x0 + gestureState.dx - ViewPosX) / step,
          );
          panX.value = withTiming(rate, {duration: 100});
        },
        onPanResponderMove: (event, gestureState) => {
          const rate = Math.floor(
            (gestureState.x0 + gestureState.dx - ViewPosX) / step,
          );
          panX.value = withTiming(rate, {duration: 100});
        },
        onPanResponderRelease: (event, gestureState) => {
          const rate = Math.floor(
            (gestureState.x0 + gestureState.dx - ViewPosX) / step,
          );
          panX.value = withTiming(rate, {duration: 100});

          setValue(Math.min(5, Math.max(0, rate)));
          setScrollAble(true);
        },
        onPanResponderTerminate: (event, gestureState) => {
          const rate = Math.floor(
            (gestureState.x0 + gestureState.dx - ViewPosX) / step,
          );
          panX.value = withTiming(rate, {duration: 100});

          setValue(Math.min(5, Math.max(0, rate)));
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
      <StarBackground pointerEvents={'none'} style={{width: starRatingWidth}} />
      <AnimatedView pointerEvents={'none'} style={animatedStyle} />
      <StarsContainer
        onLayout={StarsContainerOnLayout}
        {...panResponders.panHandlers}>
        <Icons.InvisibleStarIcon
          height={31}
          background={GlobalColor.GrayScale[20]}
        />
      </StarsContainer>
    </Container>
  );
}

const Container = styled.View`
  align-items: center;
  flex-direction: row;
`;
const StarBackground = styled.View`
  position: absolute;
  height: 29px;
  background-color: ${GlobalColor.GrayScale[50]};
`;
const AnimatedView = styled(Animated.View)`
  position: absolute;
  height: 29px;
  background-color: ${GlobalColor.Main.main};
`;
const StarsContainer = styled.View`
  height: 30px;
`;
