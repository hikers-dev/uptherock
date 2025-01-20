import {useSafeAreaInsets} from 'react-native-safe-area-context';
import {useNavigation} from '@react-navigation/native';
import styled from 'styled-components/native';

import Icons from '../../assets/svg';
import GlobalColor from '../../GlobalColor';
import {Text5Medium, Text6SemiBold, Text7Bold} from '../../components/FontText';

export default function Mountain({MountainId}) {
  const insets = useSafeAreaInsets();
  const navigation = useNavigation();

  return (
    <Container
      style={{
        paddingRight: insets.right,
        paddingBottom: insets.bottom,
        paddingLeft: insets.left,
      }}>
      <BackButtonContainer style={{paddingTop: insets.top}}>
        <BackButton onPress={() => navigation.goBack()}>
          <Icons.SingleArrowIcon color={GlobalColor.white} />
        </BackButton>
      </BackButtonContainer>
      <CustomImage
        source={require('../../assets/test_images/mountain-1.png')}
      />
      <ContentContainer>
        <HeadInfoContainer>
          <LocationContainer>
            {/* 색상 바꿔야 함 */}
            <Icons.CourseLocationIcon />
            <LocationText>경기도 고양시</LocationText>
          </LocationContainer>

          <TitleText>북한산</TitleText>
          <DescriptionText>기네스북에도 오른 서울의 대표산</DescriptionText>

          <ReviewContainer>
            <Rate>
              <Icons.StarIcon />
              <RateText>4.5</RateText>
            </Rate>
            <Review>
              <ReviewText>방문자 리뷰</ReviewText>
              <ReviewText>16</ReviewText>
            </Review>
          </ReviewContainer>

          <IsOpenContainer>
            <IsOpenText style={{color: GlobalColor.GrayScale[130]}}>
              실시간 통제정보
            </IsOpenText>
            <IsOpenText style={{color: GlobalColor.Main.main}}>정상</IsOpenText>
          </IsOpenContainer>
        </HeadInfoContainer>

        <DetailInfoContainer></DetailInfoContainer>
      </ContentContainer>
      <준비중화면>
        <준비중상자>
          <준비중화면Text>산 정보 페이지는 준비중입니다.</준비중화면Text>
        </준비중상자>
      </준비중화면>
    </Container>
  );
}

const 준비중화면 = styled.View`
  position: absolute;
  width: 100%;
  height: 100%;
  background: rgba(15, 24, 17, 0.6);
`;
const 준비중상자 = styled.View`
  margin: auto;
  bottom: 100px;
  align-items: center;
  justify-content: center;
  width: 284px;
  height: 71px;
  background: ${GlobalColor.white};
`;
const 준비중화면Text = styled(Text7Bold)`
  color: ${GlobalColor.black};
`;

const Container = styled.View``;

const BackButtonContainer = styled.View`
  z-index: 100;
  position: absolute;
  display: flex;
  width: 375px;
  padding: 12px 6px;
`;
const BackButton = styled.Pressable`
  display: flex;
  width: 36px;
  height: 36px;
  padding: 6px;
  justify-content: center;
  align-items: center;
`;

const CustomImage = styled.Image`
  /* position: absolute; */
  z-index: -1;
  width: 100%;
  /* height: 100%; */
`;

const ContentContainer = styled.View`
  background-color: ${GlobalColor.white};
  height: 100%;
  margin-top: -20px;
  border-radius: 20px 20px 0px 0px;
`;

const HeadInfoContainer = styled.View`
  margin: 29px 0 20px 15px;
`;
const LocationContainer = styled.View`
  display: flex;
  flex-direction: row;
  align-items: center;
  gap: 4px;
`;
const LocationText = styled(Text5Medium)`
  color: ${GlobalColor.GrayScale[90]};
  font-size: 14px;
  letter-spacing: -0.175px;
`;
const TitleText = styled(Text7Bold)`
  color: ${GlobalColor.GrayScale[130]};
  font-size: 24px;
  letter-spacing: -0.3px;
`;
const DescriptionText = styled(Text5Medium)`
  top: 3px;
  color: ${GlobalColor.GrayScale[70]};
  font-size: 14px;
  letter-spacing: -0.175px;
`;

const ReviewContainer = styled.View`
  margin-top: 12px;
  display: flex;
  flex-direction: row;
  gap: 10px;
`;
const Rate = styled.View`
  display: flex;
  flex-direction: row;
`;
const RateText = styled(Text7Bold)`
  color: ${GlobalColor.GrayScale[130]};
  font-size: 13px;
  letter-spacing: -0.162px;
`;
const Review = styled.View`
  display: flex;
  flex-direction: row;
`;
const ReviewText = styled(Text6SemiBold)`
  color: ${GlobalColor.GrayScale[90]};
  font-size: 13px;
  letter-spacing: -0.162px;
`;

const IsOpenContainer = styled.View`
  margin-top: 6px;
  display: flex;
  flex-direction: row;
  gap: 5px;
`;
const IsOpenText = styled(Text6SemiBold)`
  font-size: 13px;
  letter-spacing: -0.162px;
`;

const DetailInfoContainer = styled.View``;
