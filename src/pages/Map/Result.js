import {useSafeAreaInsets} from 'react-native-safe-area-context';
import {useState} from 'react';
import styled from 'styled-components/native';

import GlobalColor from '../../GlobalColor';
import HeaderBox from '../../components/HeaderBox';

import CourseInfo from '../../components/Result/CourseInfo';
import ActivityInfo from '../../components/Result/ActivityInfo';
import CourseReview from '../../components/Result/CourseReview';
import Complete from '../../components/Result/Complete';

export default function Mountain() {
  const insets = useSafeAreaInsets();

  const [scrollAble, setScrollAble] = useState(true);

  return (
    <Container
      style={{
        paddingTop: insets.top,
        paddingRight: insets.right,
        paddingBottom: insets.bottom,
        paddingLeft: insets.left,
      }}>
      <HeaderBox head={'등산 결과 확인'} isShareButton={true} />

      <ContentsContainer scrollEnabled={scrollAble}>
        <Complete />

        <CourseInfo setScrollAble={setScrollAble} />

        <ActivityInfo />

        {/* <GettedMP /> */}

        <CourseReview />
      </ContentsContainer>
    </Container>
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
