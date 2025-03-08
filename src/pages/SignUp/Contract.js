import {useEffect, useState} from 'react';
import styled from 'styled-components/native';

import {useAppContext} from '../../App';
import {setItemByString} from '../../api/AsyncStorage';
import {
  NICKNAME,
  IS_LOGINED,
  PHONE_NUMBER,
  AGE,
  SEX,
  HEIGHT,
  WEIGHT,
} from '../../constants/StorageKeys';
import RequestService from '../../api/DatabaseApiController';
import {useSignUpContext} from '../../context/SignUpContext';
import Icons from '../../assets/svg';
import GlobalColor from '../../GlobalColor';
import {Text6SemiBold, Text7Bold} from '../../components/FontText';
import {GrayButton} from '../../components/Buttons';

import CommonFormat from '../../components/SignUp/CommonFormat';

// TODO: 마지막 가입완료 화면이 3초정도간 뜬 뒤, 스플래시화면이 딱 뜨고 넘어가면 좋을 것 같긴하다.

export default function Contract() {
  const [allAccept, setAllAccept] = useState(false);
  // 사실상 임시 변수임 이런거 동의는 어떤식으로 해야되는거지?
  const [TOS, setTOS] = useState(false); // 이용약관
  const [privacyPolicy, setPrivacyPolicy] = useState(false); // 개인정보
  const [marketing, setMarketing] = useState(false); // 마케팅
  const [signUp, setSignUp] = useState(false);
  const [showSignUpScreen, setShowSignUpScreen] = useState(false);

  const {setIsLogined} = useAppContext();
  const {
    nickName,
    phoneNumber,
    birthYear,
    birthMonth,
    birthDay,
    gender,
    height,
    weight,
  } = useSignUpContext();

  useEffect(() => setSignUp(TOS && privacyPolicy), [TOS, privacyPolicy]);
  useEffect(() => {
    setTOS(allAccept);
    setPrivacyPolicy(allAccept);
    setMarketing(allAccept);
  }, [allAccept]);

  const goToMainScreen_Login = async () => {
    await setItemByString(IS_LOGINED, 'true');
    await setItemByString(NICKNAME, nickName);
    await setItemByString(PHONE_NUMBER, phoneNumber);
    await setItemByString(AGE, `${birthYear}${birthMonth}${birthDay}`);
    await setItemByString(SEX, gender);
    await setItemByString(HEIGHT, height.toString());
    await setItemByString(WEIGHT, weight.toString());

    setIsLogined(true);
    console.log('goToMainScreen_Login');
  };

  const onPressHandler = () => {
    setShowSignUpScreen(true);

    RequestService.signUpPost(
      nickName,
      phoneNumber,
      `${birthYear}${birthMonth}${birthDay}`,
      gender,
      height,
      weight,
    )
      .then(req => console.log(req.data))
      .catch(err => console.log(err.response.data));
  };

  return (
    <CommonFormat title={'앱을 사용하려면 동의가 필요해요'} subTitle={''}>
      <AllAcceptContainer>
        <AllAcceptText>전체 동의</AllAcceptText>
        <CheckButton
          cur={allAccept}
          onPress={() => setAllAccept(cur => !cur)}
        />
      </AllAcceptContainer>

      <AcceptmentContainer>
        <Acceptment
          onPress={() => setTOS(cur => !cur)}
          cur={TOS}
          text={'이용약관 (필수)'}
        />
        <Acceptment
          onPress={() => setPrivacyPolicy(cur => !cur)}
          cur={privacyPolicy}
          text={'개인정보 수집 및 이용 (필수)'}
        />
        <Acceptment
          onPress={() => setMarketing(cur => !cur)}
          cur={marketing}
          text={'마케팅 정보 수신 (선택)'}
        />
      </AcceptmentContainer>

      <JustifyFlexEnd>
        <BottomButton
          onPress={() => onPressHandler()}
          weight={7}
          size={17}
          disabled={!signUp}
          signUp={signUp}>
          계속하기
        </BottomButton>
      </JustifyFlexEnd>

      <LastScreen visible={showSignUpScreen} statusBarTranslucent={true}>
        <Background onPress={() => goToMainScreen_Login()}>
          <MainImage source={require('../../assets/UpTheRockIcon.png')} />
          <Text1>가입이 완료되셨네요!</Text1>
          <Text2>오르락과 함께 등산해볼까요?</Text2>
        </Background>
      </LastScreen>
    </CommonFormat>
  );
}

const CheckButton = ({cur, onPress}) => (
  <AcceptButton onPress={onPress}>
    <Icons.CheckCircleIcon color={cur ? '#5AC563' : '#CCCCCC'} size={24} />
  </AcceptButton>
);
const AcceptButton = styled.Pressable``;

const Acceptment = ({text, cur, onPress}) => (
  <ItemContainer>
    <Left>
      <CheckButton cur={cur} onPress={onPress} />
      <ItemText>{text}</ItemText>
    </Left>
    <MoreInfoButton>
      <Icons.SingleArrowIcon rotate={180} color={'#858585'} />
    </MoreInfoButton>
  </ItemContainer>
);

const AllAcceptContainer = styled.View`
  flex-direction: row;
  align-items: center;
  justify-content: space-between;
  padding: 17px 20px;
`;
const AllAcceptText = styled(Text6SemiBold)`
  color: ${GlobalColor.GrayScale[100]};
  font-size: 18px;
`;

const AcceptmentContainer = styled.View`
  border-top-width: 1px;
  border-top-color: ${GlobalColor.GrayScale[45]};
  padding-top: 20px;
  gap: 15px;
`;
const ItemContainer = styled.View`
  flex-direction: row;
  justify-content: space-between;
`;
const ItemText = styled(Text6SemiBold)`
  color: ${GlobalColor.GrayScale[100]};
  font-size: 15px;
`;
const Left = styled.View`
  flex-direction: row;
  gap: 10px;
`;
const MoreInfoButton = styled.Pressable``;

const JustifyFlexEnd = styled.KeyboardAvoidingView`
  flex: 1;
  justify-content: flex-end;
  margin-bottom: 20px;
`;
const BottomButton = styled(GrayButton)`
  border-radius: 100px;
  height: 54px;
  background-color: ${props =>
    props.signUp ? GlobalColor.Main.main : GlobalColor.GrayScale[50]};
`;

const LastScreen = styled.Modal``;
const Background = styled.Pressable`
  flex: 1;
  background-color: ${GlobalColor.Main[10]};
  align-items: center;
  justify-content: center;
`;
const MainImage = styled.Image`
  width: 150px;
  height: 150px;
`;
const CustomText = styled(Text7Bold)`
  color: ${GlobalColor.GrayScale[125]};
`;
const Text1 = styled(CustomText)`
  font-size: 17px;
`;
const Text2 = styled(CustomText)`
  font-size: 23px;
`;
