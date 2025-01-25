import styled from 'styled-components/native';
import ResultItemBox from './ResultItemBox';
import Icons from '../../assets/svg';
import {Text7Bold} from '../FontText';
import GlobalColor from '../../GlobalColor';
import {GreenButton, WhiteReviewButton} from '../Buttons';

// TODO: 상세리뷰 작성 여부 상태에 따라 버튼 변화
// TODO: 별 갯수 조절 기능
// TODO: 상세리뷰 화면 및 기능

export default function CourseReview() {
  const starDetailCategories = ['경치', '등산로', '안내시설'];

  const buttonStyle = {height: 48, flex: 1};

  return (
    <ResultItemBox title={'등산로 리뷰'}>
      <Container>
        <TotalStars>
          <TextContainer>
            <GrayText>전체 별점 </GrayText>
            <GrayText style={{color: GlobalColor.Main.main}}>0.00</GrayText>
          </TextContainer>

          <StarsContainer>
            <Icons.StarIcon size={44} color={'red'} />
            <Icons.StarIcon size={44} />
            <Icons.StarIcon size={44} />
            <Icons.StarIcon size={44} />
            <Icons.StarIcon size={44} />
          </StarsContainer>
        </TotalStars>

        {/* 상세리뷰 작성했는지에 따라 변화 */}
        <StarDetails>
          {starDetailCategories.map(item => (
            <Item key={item}>
              <For>{item}</For>
              {/* 설정한 별 갯수에 따라 코멘트가 달라져야 함 */}
              <GrayText>뷰가 아쉬워요</GrayText>
              {/* 터치한 곳에 따라 갯수가 정해짐. 스와이프로 정할 수도 있으면 좋을 듯 */}
              <StarsContainer>
                <Icons.StarIcon size={30} />
                <Icons.StarIcon size={30} />
                <Icons.StarIcon size={30} />
                <Icons.StarIcon size={30} />
                <Icons.StarIcon size={30} />
              </StarsContainer>
            </Item>
          ))}
        </StarDetails>

        {/* 마찬가지로 상세리뷰 작성 여부에 따라 유무 변화 */}
        <ReviewContainer></ReviewContainer>

        {/* 별점 등록 했는지, 상세리뷰 작성 했는지에 따라 변화해야 함 */}
        <ButtonContainer>
          <WhiteReviewButton style={buttonStyle} />
          <GreenButton style={buttonStyle} weight={7} size={16}>
            저장
          </GreenButton>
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
  background-color: red;
  margin-bottom: 24px;
`;
const TextContainer = styled.View`
  align-items: center;
  flex-direction: row;
  background-color: blue;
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

const StarsContainer = styled.View`
  align-items: center;
  flex-direction: row;
  gap: 2px;
  background-color: green;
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
