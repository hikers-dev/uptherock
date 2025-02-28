import styled from 'styled-components/native';
import GlobalColor from '../../GlobalColor';
import HeaderBox from '../HeaderBox';
import {Text4Regular, Text5Medium, Text6SemiBold} from '../FontText';
import Icons from '../../assets/svg';

export default function WriteReview() {
  return (
    <Container>
      <HeaderBox style={{borderBottomWidth: 1, borderBottomColor: '#F4F6FA'}} />

      <StarRateContainer>
        <TotalRate>
          <RateText>전체 별점</RateText>
          <StarsContainer>
            <Icons.StarIcon size={24} />
            <Icons.StarIcon size={24} />
            <Icons.StarIcon size={24} />
            <Icons.StarIcon size={24} />
            <Icons.StarIcon size={24} />
          </StarsContainer>
          <ExtendButton onPress={() => console.log('상세 별점 보이기')}>
            <Icons.SingleArrowIcon
              color={GlobalColor.GrayScale[60]}
              transform={'rotate(-90)'}
            />
          </ExtendButton>
        </TotalRate>

        <DetailRates>
          <ViewRate>
            <RateText>경치</RateText>
            <StarsContainer>
              <Icons.StarIcon size={24} />
              <Icons.StarIcon size={24} />
              <Icons.StarIcon size={24} />
              <Icons.StarIcon size={24} />
              <Icons.StarIcon size={24} />
            </StarsContainer>
          </ViewRate>
          <RouteRate>
            <RateText>등산로</RateText>
            <StarsContainer>
              <Icons.StarIcon size={24} />
              <Icons.StarIcon size={24} />
              <Icons.StarIcon size={24} />
              <Icons.StarIcon size={24} />
              <Icons.StarIcon size={24} />
            </StarsContainer>
          </RouteRate>
          <InfoRate>
            <RateText>안내시설</RateText>
            <StarsContainer>
              <Icons.StarIcon size={24} />
              <Icons.StarIcon size={24} />
              <Icons.StarIcon size={24} />
              <Icons.StarIcon size={24} />
              <Icons.StarIcon size={24} />
            </StarsContainer>
          </InfoRate>
        </DetailRates>
      </StarRateContainer>

      <InputTitleContainer>
        <TitleInput />
        <MaxTextCounter>0/100</MaxTextCounter>
      </InputTitleContainer>

      <InputTextContainer></InputTextContainer>

      <AttachmentsContainer>
        <InnerText>미디어 첨부</InnerText>
        <AttachmentButtons>
          <ImageButton>
            <Icons.ImageIcon />
          </ImageButton>
          <MediaButton>
            <Icons.MediaIcon />
          </MediaButton>
        </AttachmentButtons>
      </AttachmentsContainer>

      <AnonymousContainer>
        <InnerText>익명으로 작성</InnerText>
        <ToggleButton></ToggleButton>
      </AnonymousContainer>
    </Container>
  );
}

const Container = styled.View`
  border-radius: 16px;
  background-color: ${GlobalColor.white};
  border-bottom-width: 1px;
  border-bottom-color: ${GlobalColor.GrayScale[30]};
`;

// 임시저장 일단 사라져서 안만듬
const HeaderContainer = styled.View`
  align-items: center;
  flex-direction: row;
`;
const TempBox = styled.View`
  display: flex;
  padding: 6px 12px;
  justify-content: center;
  align-items: center;
  border-radius: 99px;
  background: rgba(1, 19, 39, 0.5);
`;

const StarRateContainer = styled.View`
  display: flex;
  padding: 14px 16px;
  gap: 16px;

  border-bottom-width: 1px;
  border-bottom-color: #f4f6fa;
`;
const TotalRate = styled.View`
  flex-direction: row;
  gap: 10px;
`;
const RateText = styled(Text6SemiBold)`
  color: ${GlobalColor.GrayScale[80]};
  font-size: 16px;
  letter-spacing: -0.2px;
`;
const StarsContainer = styled.View`
  flex-direction: row;
`;
const ExtendButton = styled.Pressable``;

const DetailRates = styled.View`
  gap: 4px;
`;
const ViewRate = styled.View`
  flex-direction: row;
  gap: 10px;
`;
const RouteRate = styled.View`
  flex-direction: row;
  gap: 10px;
`;
const InfoRate = styled.View`
  flex-direction: row;
  gap: 10px;
`;

const InputTitleContainer = styled.View`
  padding-left: 12px;
  padding-right: 16px;
  flex-direction: row;
  justify-content: space-between;
  align-items: center;

  border-bottom-width: 1px;
  border-bottom-color: ${GlobalColor.GrayScale[30]};
`;
const TitleInput = styled.TextInput.attrs({
  placeholder: '제목 입력',
  placeholderTextColor: GlobalColor.GrayScale[50],
})`
  flex: 1;
  font-family: 'Pretendard-Regular';
  font-weight: 400;
  font-size: 16px;
  letter-spacing: -0.2px;
  /* background-color: red; */
`;
const MaxTextCounter = styled(Text4Regular)`
  color: ${GlobalColor.GrayScale[80]};
  font-size: 14px;
  letter-spacing: -0.175px;
`;

const InputTextContainer = styled.View`
  padding: 16px;
`;

const AttachmentsContainer = styled.View`
  padding: 6px 16px;
  gap: 6px;
`;
const AttachmentButtons = styled.View`
  flex-direction: row;
  gap: 12px;
`;
const ImageButton = styled.Pressable``;
const MediaButton = styled.Pressable``;

const AnonymousContainer = styled.View`
  flex-direction: row;
  padding: 10px 16px;
  justify-content: space-between;
`;
const ToggleButton = styled.Pressable`
  width: 44px;
  height: 24px;
  background-color: red;
`;

const InnerText = styled(Text5Medium)`
  color: ${GlobalColor.GrayScale[100]};
  font-size: 15px;
  letter-spacing: -0.187px;
`;
