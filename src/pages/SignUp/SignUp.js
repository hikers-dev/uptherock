import {useSafeAreaInsets} from 'react-native-safe-area-context';
import {useNavigation} from '@react-navigation/native';
import styled from 'styled-components/native';

import Icons from '../../assets/svg';
import GlobalColor from '../../GlobalColor';
import {Text5Medium, Text7Bold} from '../../components/FontText';
import {SignUpScreen} from '../../constants/ScreenNames';
import {GreenButton} from '../../components/Buttons';

export default function SignUpUI() {
  const insets = useSafeAreaInsets();
  const navigator = useNavigation();

  return (
    <Container
      style={{
        paddingTop: insets.top,
        paddingRight: insets.right,
        paddingBottom: insets.bottom,
        paddingLeft: insets.left,
      }}>
      <Center>
        <MainIcon source={require('../../assets/UpTheRockIcon.png')} />
        <MainText>지금 바로{'\n'}새로운 모험에 뛰어드세요</MainText>
      </Center>

      <ButtonsContainer>
        <SignUpButton
          onPress={() => navigator.navigate(SignUpScreen.PHONE)}
          weight={7}
          size={16}>
          새로 시작하기
        </SignUpButton>

        <SNS>
          <SNSText>또는 SNS로 3초만에 시작하기</SNSText>
          <SNSButtons>
            <Kakao onPress={() => console.log('카카오로 로그인')}>
              <Icons.KakaoIcon />
            </Kakao>
            <Google onPress={() => console.log('구글로 로그인')}>
              <Icons.GoogleIcon />
            </Google>
            <Naver onPress={() => console.log('네이버로 로그인')}>
              <Icons.NaverIcon />
            </Naver>
          </SNSButtons>
        </SNS>

        <AlreadyHasAccount onPress={() => console.log('계정 확인하기')}>
          <AHAText>이미 계정이 있나요?</AHAText>
        </AlreadyHasAccount>
      </ButtonsContainer>
    </Container>
  );
}

const Container = styled.View`
  display: flex;
  flex: 1;
  background: ${GlobalColor.white};
`;

const Center = styled.View`
  flex: 1;
  align-items: center;
  justify-content: center;
  gap: 20px;
`;
const MainIcon = styled.Image`
  width: 49.718px;
  height: 48.843px;
`;
const MainText = styled(Text7Bold)`
  text-align: center;
  color: ${GlobalColor.GrayScale[120]};
  font-size: 20px;
  letter-spacing: -0.25px;
`;

const ButtonsContainer = styled.View`
  padding: 0 16px;
  align-items: center;
  gap: 16px;
`;
const SignUpButton = styled(GreenButton)`
  height: 48px;
  width: 100%;
`;

const ButtonCommonStyle = styled.Pressable`
  height: 48px;
  align-items: center;
  justify-content: center;
  border-radius: 8px;
  background: ${GlobalColor.GrayScale[20]};
`;
const SNS = styled.View`
  align-items: center;
  gap: 10px;
`;
const SNSText = styled(Text5Medium)`
  color: ${GlobalColor.GrayScale[70]};
  font-size: 14px;
  letter-spacing: -0.175px;
`;
const SNSButtons = styled.View`
  flex-direction: row;
  justify-content: space-between;
  width: 100%;
  gap: 10px;
`;
const Kakao = styled(ButtonCommonStyle)`
  flex: 1;
`;
const Google = styled(ButtonCommonStyle)`
  flex: 1;
`;
const Naver = styled(ButtonCommonStyle)`
  flex: 1;
`;

const AlreadyHasAccount = styled(ButtonCommonStyle)`
  width: 100%;
  margin-bottom: 20px;
`;
const AHAText = styled(Text7Bold)`
  color: ${GlobalColor.GrayScale[100]};
  font-size: 16px;
`;
