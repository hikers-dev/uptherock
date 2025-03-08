import {useEffect, useState} from 'react';
import Animated, {
  Extrapolation,
  interpolate,
  LinearTransition,
  useAnimatedStyle,
  useSharedValue,
  withTiming,
  withDelay,
} from 'react-native-reanimated';
import styled, {css} from 'styled-components';

import GlobalColor from '../GlobalColor';
import {Text5Medium, Text7Bold, Text9Black} from '../components/FontText';
import openBrowser from '../components/WebView';

export default function Comunity() {
  const [index, setIndex] = useState(0);
  const [showingData, setShowingData] = useState([]);

  const texts = [
    <CustomText>
      여러분은 <Green>오르락</Green>의 첫걸음과 함께하고 계십니다
    </CustomText>,
    <CustomText>
      {'\n'}
      <Green>오르락</Green>은 <Bold>더 재미있고 역동적인 등산문화를</Bold>
      {'\n'}
      만들고자 합니다!
    </CustomText>,
    <Comment>
      {'\n'}
      "이 기능은 꼭 필요하다!"{'\n'}"이건 좀 별로다…"{'\n'}"이런 거 넣어주면
      대박!"
    </Comment>,
    <CustomText>
      {'\n'}
      여러분의 한마디가 곧 <Green>오르락</Green>의 방향이 됩니다.
    </CustomText>,
    <Big>
      {'\n'}아래 링크를 통해{'\n'}솔직한 의견을 남겨주세요!
    </Big>,
    <Small>(1~2분 소요)</Small>,
    <CustomText>
      🔥 참여해주신 분들 모두 정식출시에 맞추어{'\n'}
      <Red>특별한 혜택</Red>을 제공해 드리겠습니다!
    </CustomText>,
    <Link onPress={() => openBrowser('https://smore.im/form/85Hj7CM9rR')}>
      {'\n'}https://smore.im/form/85Hj7CM9rR
    </Link>,
  ];

  useEffect(() => {
    const addData = () => {
      setShowingData(datas => [...datas, texts[index]]);
      if (index < texts.length - 1) setIndex(cur => cur + 1);
    };

    if (index) {
      setTimeout(() => {
        addData();
      }, 700);
    } else {
      addData();
    }
  }, [index]);

  return (
    <Animated.FlatList
      data={showingData}
      renderItem={({item}) => <CustomAnimatedView>{item}</CustomAnimatedView>}
      itemLayoutAnimation={LinearTransition}
      style={{flex: 1, backgroundColor: 'white'}}
      contentContainerStyle={{
        flex: 1,
        alignContent: 'center',
        justifyContent: 'center',
      }}
      keyExtractor={(item, idx) => idx.toString()}
    />
  );
}

const CustomAnimatedView = ({children}) => {
  const animValue = useSharedValue(0);

  useEffect(() => {
    animValue.value = withDelay(100, withTiming(1, {duration: 700}));
  }, []);

  const animatedStyle = useAnimatedStyle(() => ({
    opacity: animValue.value,
    top: interpolate(animValue.value, [0, 1], [10, 0], Extrapolation.CLAMP),
  }));

  return <Animated.View style={animatedStyle}>{children}</Animated.View>;
};

const CommonStlye = css`
  font-size: 15px;
  letter-spacing: -0.187px;
  text-align: center;
`;
const CustomText = styled(Text5Medium)`
  color: black;
  ${CommonStlye}
`;
const Green = styled(Text7Bold)`
  color: ${GlobalColor.Main.main};
  ${CommonStlye}
`;
const Bold = styled(Text9Black)`
  color: black;
  ${CommonStlye}
`;
const Comment = styled(Text7Bold)`
  color: ${GlobalColor.GrayScale[100]};
  ${CommonStlye}
`;
const Big = styled(CustomText)`
  font-size: 20px;
  letter-spacing: -0.25px;
`;
const Small = styled(CustomText)`
  font-size: 12px;
  letter-spacing: -0.15px;
`;
const Red = styled(CustomText)`
  color: red;
`;
const Link = styled(Text7Bold)`
  color: #475067;
  font-size: 20px;
  letter-spacing: -0.25px;
  text-align: center;
`;
