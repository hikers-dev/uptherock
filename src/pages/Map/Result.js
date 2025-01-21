import {useSafeAreaInsets} from 'react-native-safe-area-context';
import styled from 'styled-components/native';

import GlobalColor from '../../GlobalColor';
import HeaderBox from '../../components/HeaderBox';

export default function Mountain({MountainId}) {
  const insets = useSafeAreaInsets();

  return (
    <Container
      style={{
        paddingTop: insets.top,
        paddingRight: insets.right,
        paddingBottom: insets.bottom,
        paddingLeft: insets.left,
      }}>
      <HeaderBox head={'등산 결과 확인'} isShareButton={true} />

      <ContentsContainer></ContentsContainer>
    </Container>
  );
}

const Container = styled.View`
  flex: 1;
  background: ${GlobalColor.GrayScale[20]};
`;

const ContentsContainer = styled.View``;
