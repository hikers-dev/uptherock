import styled from 'styled-components/native';

import MainIcon from '../assets/UpTheRockIcon.png';
import GlobalColor from '../GlobalColor';
import {Text5Medium, Text7Bold} from '../components/FontText';

import {GreenButton} from '../components/Buttons';

// Stack navigation 이용해서 로그인화면으로 넘어와야하나?
// Bottom Tab이랑 로그인 화면 두 개 Stack으로 설정해서 화면 정할 수 있게?
export default function SignUpUI() {
  <Container>
    <Center>
      {/* // img 이렇게 하는게 아닐걸? */}
      <MainIcon />
      <MainText>지금 바로</MainText>
      <MainText>새로운 모험에 뛰어드세요</MainText>
    </Center>

    <ButtonsContainer>
      <SignUpButton
        onPress={() =>
          console.log('stack navigation이용해서 회원가입 화면으로 넘어가기')
        }
        weight={7}
        size={16}>
        새로 시작하기
      </SignUpButton>

      <SNS>
        <SNSText>또는 SNS로 3초만에 시작하기</SNSText>
        <SNSButtons>
          <Kakao></Kakao>
          <Google></Google>
          <Naver></Naver>
        </SNSButtons>
      </SNS>

      <AlreadyHasAccount>
        <AHAText>이미 계정이 있나요?</AHAText>
      </AlreadyHasAccount>
    </ButtonsContainer>
  </Container>;
}

const Container = styled.View``;

const Center = styled.View`
  align-items: center;
  justify-content: center;
`;
const MainText = styled(Text7Bold)`
  color: ${GlobalColor.GrayScale[120]};
  font-size: 20px;
  letter-spacing: -0.25px;
`;

const ButtonsContainer = styled.View``;
const SignUpButton = styled(GreenButton)``;

const SNS = styled.View``;
const SNSText = styled(Text5Medium)`
  color: ${GlobalColor.GrayScale[70]};
  font-size: 14px;
  letter-spacing: -0.175px;
`;
const SNSButtons = styled.View``;
const Kakao = styled.Pressable``;
const Google = styled.Pressable``;
const Naver = styled.Pressable``;

const AlreadyHasAccount = styled.Pressable``;
const AHAText = styled(Text7Bold)`
  color: ${GlobalColor.GrayScale[100]};
  font-size: 16px;
`;
