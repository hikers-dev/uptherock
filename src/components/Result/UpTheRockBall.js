import {Component, useState} from 'react';
import {Dimensions, Modal} from 'react-native';
import styled from 'styled-components/native';
import LinearGradient from 'react-native-linear-gradient';
import Animated, {
  interpolate,
  useAnimatedStyle,
  withTiming,
} from 'react-native-reanimated';
import LottieView from 'lottie-react-native';

import GlobalColor from '../../GlobalColor';
import {Text5Medium, Text6SemiBold, Text8ExtraBold} from '../FontText';
import {useNavigation} from '@react-navigation/native';

const {width, height} = Dimensions.get('window');

// 이거 좀 짜치나?
class Firework extends Component {
  constructor(props) {
    super(props);
    // 각 인스턴스마다 랜덤한 속성을 가지도록 설정
    this.size = Math.random();
    this.speed = interpolate(Math.random(), [0, 1], [0.3, 1]);

    this.xOffset = (Math.random() - 0.9) * 200 - this.size * 100; // -50 ~ 50px
    this.yOffset = (Math.random() - 0.9) * 200 - this.size * 100; // -50 ~ 50px

    this.state = {
      renderKey: Math.random(), // 강제 리렌더링을 위한 키
      x: width / 2 + this.xOffset, // 초기 X 좌표 (화면 중앙 기준)
      y: height / 3 + this.yOffset, // 초기 Y 좌표 (화면 중앙 기준)
    };
  }

  // 애니메이션이 끝날 때 새로운 랜덤 값으로 업데이트
  handleAnimationFinish = () => {
    this.size = Math.min(Math.random(), 0.8);
    this.speed = interpolate(Math.random(), [0, 1], [0.3, 1]);

    const newX = width / 2 + (Math.random() - 0.9) * 200 - this.size * 100;
    const newY = height / 3 + (Math.random() - 0.9) * 200 - this.size * 100;

    this.setState({x: newX, y: newY, renderKey: Math.random()}); // 위치 업데이트
  };

  render() {
    return (
      <LottieView
        key={this.state.renderKey} // 강제 리렌더링을 위해 key 변경
        style={{
          position: 'absolute',
          width: `${this.size * 80}%`,
          height: `${this.size * 80}%`,
          left: this.state.x,
          top: this.state.y,
        }}
        source={require('@/assets/animations/celebrate.json')}
        autoPlay
        loop={false}
        speed={this.speed}
        onAnimationFinish={this.handleAnimationFinish} // 애니메이션 종료 시 업데이트
      />
    );
  }
}

export default function UpTheRockBall({isHisotry = false}) {
  const navigation = useNavigation();
  const [isOpened, setIsOpened] = useState(false);
  const [opening, setOpening] = useState(false);

  const animatedStyle = useAnimatedStyle(() => {
    const spinValue = interpolate(opening, [0, 1], [0, 360 * 4]);
    const rotateValue = withTiming(`${spinValue}deg`, {duration: 2000});

    return {
      transform: [{rotateY: rotateValue}],
    };
  });

  return (
    <Container
      start={{x: 0, y: 0}}
      end={{x: 0, y: 1}}
      locations={[0, 1]}
      colors={['rgba(90, 197, 99, 0.16)', 'rgba(59, 181, 69, 0.02)']}>
      <GetRewardText>완등 보상을 받았어요!</GetRewardText>
      {isOpened || isHisotry ? (
        <RewardBox
          style={{width: 97, height: 151, marginBottom: 12}}
          onPress={() => navigation.navigate('UpTheRock')}>
          <CardImage
            source={require('@/assets/UpTheRockRewardImg/openedCard.png')}
          />
        </RewardBox>
      ) : (
        <>
          <CardImage
            style={{position: 'absolute', top: 30}}
            source={require('@/assets/UpTheRockRewardImg/QuestionMarks.png')}
          />
          <RewardBackground>
            <RewardBox
              style={{width: 83, height: 137}}
              onPress={() => setOpening(true)}>
              <CardImage
                source={require('@/assets/UpTheRockRewardImg/secretCard.png')}
              />
            </RewardBox>
          </RewardBackground>
        </>
      )}

      <Modal transparent={true} statusBarTranslucent={true} visible={opening}>
        <OpeningBackground
          onPress={() => {
            setIsOpened(true);
            setOpening(false);
          }}>
          <Animated.View style={animatedStyle}>
            <RewardBox
              style={{width: 187, height: 260}}
              onPress={() => navigation.navigate('UpTheRock')}>
              <CardImage
                source={require('@/assets/UpTheRockRewardImg/openingCard.png')}
              />
            </RewardBox>
          </Animated.View>
          <Firework />
          <Firework />
          <Firework />
        </OpeningBackground>
      </Modal>
    </Container>
  );
}

const Container = styled(LinearGradient)`
  width: 100%;
  padding-top: 20px;
  border-radius: 16px;
  border-width: 2px;
  border-color: ${GlobalColor.Main.main};
  align-items: center;
  overflow: hidden;
`;

const GetRewardText = styled(Text8ExtraBold)`
  color: ${GlobalColor.Main[80]};
  font-size: 22px;
  letter-spacing: -0.275px;
  padding-bottom: 12px;
`;

const RewardBackground = styled.View`
  display: flex;
  width: 97px;
  height: 151px;
  padding: 7px;
  justify-content: center;
  align-items: center;
  aspect-ratio: 97/151;
  margin-bottom: 12px;

  border-radius: 8px;
  background-color: white;
`;
const RewardBox = styled.Pressable``;
const CardImage = styled.Image`
  width: 100%;
  height: 100%;
`;

const OpeningBackground = styled.Pressable`
  flex: 1;
  align-items: center;
  justify-content: center;
  background-color: rgba(0, 0, 0, 0.5);
`;
