import {useEffect, useMemo, useRef, useState} from 'react';
import {useNavigation} from '@react-navigation/native';
import styled from 'styled-components/native';

import {MapScreen} from '../../constants/ScreenNames';
import Icons from '../../assets/svg';
import GlobalColor from '../../GlobalColor';
import {Text7Bold} from '../FontText';
import {GreenButton, WhiteReviewButton} from '../Buttons';

import ResultItemBox from './ResultItemBox';
import StarRating from './StarRating';
import {Animated, Easing, useAnimatedValue} from 'react-native';
import {
  useAnimatedStyle,
  useSharedValue,
  withTiming,
} from 'react-native-reanimated';

// TODO: 상세리뷰 작성 여부 상태에 따라 버튼 변화
// TODO: 상세리뷰 화면 및 기능
// TODO: 별 갯수 변화 애니메이션 ( PanResponder, Animated(Reanimated) )

export default function CourseReview() {
  const navigation = useNavigation();

  const [totalStar, setTotalStar] = useState(0.0);
  const [viewStar, setViewStar] = useState(0);
  const [routeStar, setRouteStar] = useState(0);
  const [infoStar, setInfoStar] = useState(0);

  const [isSaved, setIsSaved] = useState(false);
  const [isDetailReview, setIsDetailReview] = useState(false);

  // const ratingAnim = useSharedValue(0);

  // // totalStar가 변경될 때 애니메이션 실행
  // useEffect(() => {
  //   ratingAnim.value = withTiming(totalStar, {
  //     duration: 150,
  //   });
  // }, [totalStar]);

  // const animatedStyle = useAnimatedStyle(() => ({
  //   width: (ratingAnim.value / 5) * 224,
  // }));

  useEffect(() => {
    const avg = (viewStar + routeStar + infoStar) / 3;
    setTotalStar(avg);
  }, [viewStar, routeStar, infoStar]);

  const starDetailCategories = [
    {
      text: '경치',
      coment: [
        '추천하지 않아요',
        '뷰가 아쉬워요',
        '그냥 평범해요',
        '경치가 아름다워요',
        '세상에 둘도없는 장관이에요',
      ],
      value: viewStar,
      setValue: setViewStar,
    },
    {
      text: '등산로',
      coment: [
        '등산하기 매우 불편했어요',
        '아쉽게 조성되어 있어요',
        '괜찮게 정비되어 있어요',
        '잘 정비되어 있어요',
        '완벽하게 정비되어 있어요',
      ],
      value: routeStar,
      setValue: setRouteStar,
    },
    {
      text: '안내시설',
      coment: [
        '매우 낙후되어 있어요',
        '낙후되어 있어요',
        '괜찮게 정비되어 있어요',
        '잘 정비되어 있어요',
        '완벽하게 정비되어 있어요',
      ],
      value: infoStar,
      setValue: setInfoStar,
    },
  ];
  const buttonStyle = {height: 48, flex: 1};

  return (
    <ResultItemBox title={'등산로 리뷰'}>
      <Container>
        <TotalStars>
          <TextContainer>
            <GrayText>전체 별점 </GrayText>
            <GrayText style={{color: GlobalColor.Main.main}}>
              {totalStar.toFixed(2)}
            </GrayText>
          </TextContainer>

          <StarsContainer>
            <StarBackground />
            {/* <StarRatingView style={animatedStyle} /> */}
            <Icons.InvisibleStarIcon height={47} background={'white'} />
          </StarsContainer>
        </TotalStars>

        {/* 상세리뷰 작성했는지에 따라 변화 */}
        <StarDetails>
          {starDetailCategories.map(item => (
            <Item key={item.text}>
              <For>{item.text}</For>
              <GrayText style={{display: item.value ? 'flex' : 'none'}}>
                {item.coment[item.value - 1]}
              </GrayText>
              {/* 스와이프로 정할 수도 있으면 좋을 듯 */}
              <StarsContainer style={{gap: 7}}>
                {[1, 2, 3, 4, 5].map(index => (
                  <StarButton
                    key={index}
                    onPressIn={() => item.setValue(index)}>
                    <Icons.StarIcon
                      size={25}
                      color={index <= item.value ? GlobalColor.Main.main : null}
                    />
                  </StarButton>
                ))}
              </StarsContainer>
              {/* 일단 포기
              <StarRating setValue={item.setValue} />
              */}
            </Item>
          ))}
        </StarDetails>

        {/* 마찬가지로 상세리뷰 작성 여부에 따라 유무 변화 */}
        <ReviewContainer></ReviewContainer>

        {/* 별점 등록 했는지, 상세리뷰 작성 했는지에 따라 변화해야 함 */}
        <ButtonContainer>
          {isDetailReview ? (
            <GreenButton onPress={() => navigation.navigate(MapScreen.REVIEW)}>
              상세리뷰 수정하기
            </GreenButton>
          ) : (
            <>
              {/* 상세리뷰 일단 사라져서 주석처리 */}
              {/* <WhiteReviewButton
                onPress={() => navigation.navigate(MapScreen.REVIEW)}
                style={buttonStyle}
              /> */}

              {!isSaved && (
                // 별점 세 개 다 안 주면 회색버튼 이어야 함.
                <GreenButton
                  onPress={() => console.log('저장하세용')}
                  style={buttonStyle}
                  weight={7}
                  size={16}>
                  저장
                </GreenButton>
              )}
            </>
          )}
        </ButtonContainer>
      </Container>
    </ResultItemBox>
  );
}

const Container = styled.View`
  align-items: center;
`;

const TotalStars = styled.View`
  align-items: center;
  margin-bottom: 24px;
`;
const TextContainer = styled.View`
  align-items: center;
  flex-direction: row;
  margin-bottom: 6px;
`;

const StarBackground = styled.View`
  position: absolute;
  width: 224px;
  height: 44px;
  background-color: ${GlobalColor.GrayScale[50]};
`;
const StarRatingView = styled.View`
  position: absolute;
  height: 44px;
`;

const StarDetails = styled.View`
  width: 100%;
  display: flex;
  padding: 24px 0px 30px 0px;
  align-items: flex-start;
  margin-bottom: 16px;
  gap: 20px;

  border-radius: 12px;
  background: ${GlobalColor.GrayScale[20]};
`;
const Item = styled.View`
  display: flex;
  align-items: center;
  gap: 4px;
  align-self: stretch;
`;
const For = styled(Text7Bold)`
  color: ${GlobalColor.GrayScale[130]};
  font-size: 16px;
  letter-spacing: -0.2px;
`;
const StarButton = styled.Pressable``;

const StarsContainer = styled.View`
  align-items: center;
  flex-direction: row;
`;
const GrayText = styled(Text7Bold)`
  color: ${GlobalColor.GrayScale[60]};
  font-size: 14px;
  letter-spacing: -0.175px;
`;

const ReviewContainer = styled.View``;

const ButtonContainer = styled.View`
  width: 100%;
  flex-direction: row;
  align-items: center;
  justify-content: center;
  gap: 10px;
`;
