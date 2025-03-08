import React, {useState} from 'react';
import {useNavigation} from '@react-navigation/native';
import styled from 'styled-components/native';
import LottieView from 'lottie-react-native';

import {useAppContext} from '../../App';
import {
  AGE,
  HEIGHT,
  IS_LOGINED,
  NICKNAME,
  PHONE_NUMBER,
  SEX,
  WEIGHT,
} from '../../constants/StorageKeys';
import {getItemByString, setItemByString} from '../../api/AsyncStorage';
import RequestService from '../../api/DatabaseApiController';
import {useSignUpContext} from '../../context/SignUpContext';
import {SignUpScreen} from '../../constants/ScreenNames';
import Icons from '../../assets/svg';
import GlobalColor from '../../GlobalColor';
import {Text4Regular, Text7Bold} from '../../components/FontText';
import {GrayButton} from '../../components/Buttons';

import CommonFormat from '../../components/SignUp/CommonFormat';
import {get} from 'react-native/Libraries/TurboModule/TurboModuleRegistry';

// TODO: 키패드가 numeric으로 잘 뜨는건지 확인 필요.

export default function Certify() {
  const navigator = useNavigation();
  const {setIsLogined} = useAppContext();
  const {phoneNumber} = useSignUpContext();

  const [number, setNumber] = useState('');
  const [wrong, setWrong] = useState(false);
  const [verified, setVerified] = useState(false);

  const [logIn, setLogIn] = useState(false);

  const [userId, setUserId] = useState('');

  /** 닉네임 저장 */
  const getUerId = async () => {
    try {
      const res = await RequestService.findUserId(phoneNumber);
      return res.data.userId;
    } catch (err) {
      console.log('findUserId 에러남 ㅠㅠㅠ', err);
      return null;
    }
  };

  const goToMainScreen_Login = async () => {
    const userId = await getUerId();
    console.log('userId: ', userId);
    RequestService.userInfo(userId)
      .then(async req => {
        const data = req.data;
        await setItemByString(NICKNAME, userId);
        await setItemByString(PHONE_NUMBER, phoneNumber);
        await setItemByString(AGE, data.age.toString());
        await setItemByString(SEX, data.sex);
        await setItemByString(HEIGHT, data.height.toString());
        await setItemByString(WEIGHT, data.weight.toString());
      })
      .catch(err => console.log('userInfo 에러남 ㅠㅠㅠ'));

    await setItemByString(IS_LOGINED, 'true');

    setIsLogined(true);
  };

  const onPressHandler = () => {
    // 인증 확인
    RequestService.verifySMSPost(phoneNumber.replace(/\-/g, ''), number)
      .then(req => setVerified(true)) // req.data.message == "인증 성공"
      .catch(err => setWrong(true));
    RequestService.duplicatedPhoneGet(phoneNumber)
      .then(req => {
        if (req.data == '전화번호 사용 가능') console.log('회원가입 진행');
        else if (req.data == '전화번호 사용 불가능(중복)') setLogIn(true);
      })
      .catch(err =>
        console.log(
          `locate=[src/pages/SignUp/Certify.js]: ${err.response.data}`,
        ),
      );

    // 테스트용
    // setVerified(true);
  };

  return (
    <CommonFormat
      title={'인증 번호를 입력해 주세요'}
      subTitle={
        '인증 번호가 전송됐어요. 받은 번호를 입력하면 인증이 완료돼요.'
      }>
      <InputContainer isInputted={number.length == 6} isWorng={wrong}>
        <GetNumber
          keyboardType="numeric"
          placeholder="6자리 숫자"
          maxLength={6}
          value={number}
          onChangeText={text => setNumber(text)}
        />
        {number && (
          <XButton onPress={() => setNumber('')}>
            <Icons.XIcon />
          </XButton>
        )}
      </InputContainer>

      {wrong && (
        <WrongNumber>
          올바르지 않은 인증번호입니다. 다시 입력해 주세요.
        </WrongNumber>
      )}

      <JustifyFlexEnd>
        <BottomButton
          onPress={() => onPressHandler()}
          weight={7}
          size={17}
          disabled={number.length < 6}
          isInputted={number.length == 6}>
          계속하기
        </BottomButton>
      </JustifyFlexEnd>

      <VerifiedScreen visible={verified} statusBarTranslucent={true}>
        <Background>
          <LottieView
            source={require('../../assets/animations/CheckAnimation.json')}
            style={{width: 100, height: 100}}
            autoPlay
            loop={false}
            onAnimationFinish={() => {
              setVerified(false); // 화면 뒤로가기로 되돌아왔을 때 터치가 안되서 일단 이렇게 함
              logIn
                ? goToMainScreen_Login()
                : navigator.navigate(SignUpScreen.BIRTH);
            }}
          />
          <VerifiedText>인증 완료</VerifiedText>
        </Background>
      </VerifiedScreen>
    </CommonFormat>
  );
}

const InputContainer = styled.View`
  flex-direction: row;
  align-items: center;
  border-bottom-width: 1px;
  border-bottom-color: ${props =>
    props.isWorng
      ? GlobalColor.red
      : props.isInputted
      ? GlobalColor.Main.main
      : GlobalColor.GrayScale[45]};
  margin-bottom: 14px;
`;
const GetNumber = styled.TextInput.attrs({
  placeholderTextColor: GlobalColor.GrayScale[45],
})`
  color: ${GlobalColor.GrayScale[125]};
  flex: 1;
  font-family: 'Pretendard-Regular';
  font-size: 19px;
  font-weight: 500;
`;
const XButton = styled.Pressable``;

const WrongNumber = styled(Text4Regular)`
  color: ${GlobalColor.red};
  font-size: 12px;
`;

const JustifyFlexEnd = styled.KeyboardAvoidingView`
  flex: 1;
  justify-content: flex-end;
  margin-bottom: 20px;
`;
const BottomButton = styled(GrayButton)`
  border-radius: 100px;
  height: 54px;
  background-color: ${props =>
    props.isInputted ? GlobalColor.Main.main : GlobalColor.GrayScale[50]};
`;

const VerifiedScreen = styled.Modal``;
const Background = styled.View`
  flex: 1;
  background-color: ${GlobalColor.Main[10]};
  align-items: center;
  justify-content: center;
`;
const VerifiedText = styled(Text7Bold)`
  color: #222;
  font-size: 23px;
`;
