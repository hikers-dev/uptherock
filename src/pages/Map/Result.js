import {useSafeAreaInsets} from 'react-native-safe-area-context';
import styled from 'styled-components/native';

import {ResultProvider, useResultContext} from '../../context/ResultContext';
import GlobalColor from '../../GlobalColor';
import HeaderBox from '../../components/HeaderBox';

import CourseInfo from '../../components/Result/CourseInfo';
import ActivityInfo from '../../components/Result/ActivityInfo';
import CourseReview from '../../components/Result/CourseReview';
import Complete from '../../components/Result/Complete';

function Result() {
  const insets = useSafeAreaInsets();
  const {scrollAble} = useResultContext();

  return (
    <Container
      style={{
        paddingTop: insets.top,
        paddingRight: insets.right,
        paddingBottom: insets.bottom,
        paddingLeft: insets.left,
      }}>
      {/* 돌아가기버튼 막거나 누르면 홈으로 돌아가게 해야됨 */}
      <HeaderBox head={'등산 결과 확인'} isShareButton={true} />

      <ContentsContainer scrollEnabled={scrollAble}>
        <Complete />

        <CourseInfo />

        <ActivityInfo />

        {/* <GettedMP /> */}

        <CourseReview />
      </ContentsContainer>
    </Container>
  );
}

export default function Wrapper() {
  return (
    <ResultProvider>
      <Result />
    </ResultProvider>
  );
}

const Container = styled.View`
  flex: 1;
  background: ${GlobalColor.GrayScale[20]};
`;

const ContentsContainer = styled.ScrollView.attrs({
  showsVerticalScrollIndicator: false,
  contentContainerStyle: {
    gap: 16,
    alignItems: 'center',
    paddingBottom: 16,
  },
})`
  padding: 0 16px;
`;
