import {useState} from 'react';
import {useNavigation} from '@react-navigation/native';
import styled from 'styled-components/native';
import RequestService from '../../api/DatabaseApiController';

import {useSignUpContext} from '../../context/SignUpContext';
import {SignUpScreen} from '../../constants/ScreenNames';
import Icons from '../../assets/svg';
import GlobalColor from '../../GlobalColor';
import {Text4Regular} from '../../components/FontText';
import {GrayButton} from '../../components/Buttons';

import CommonFormat from '../../components/SignUp/CommonFormat';

// TODO: 키패드가 numeric으로 잘 뜨는건지 확인 필요.

export default function PhoneNumber() {
  const navigator = useNavigation();
  const {phoneNumber, setPhoneNumber} = useSignUpContext();

  const [wrong, setWrong] = useState(false);

  const onPressHandler = () => {
    if (/^(01[016789]{1})-?[0-9]{3,4}-?[0-9]{4}$/.test(phoneNumber)) {
      // 인증번호 메시지 전송
      RequestService.sendSMSPost(phoneNumber.replace(/\-/g, ''))
        .then(req => console.log(req.data.message))
        .catch(err => console.log(err.response.data));

      navigator.navigate(SignUpScreen.CERTIFY);
    } else setWrong(true);
  };

  return (
    <CommonFormat
      title={'휴대폰 번호를 입력해주세요'}
      subTitle={
        '허위/중복 가입을 막고, 악성 사용자를 제재하는 데 사용해요. 입력한 번호는 절대 공개되지 않아요.'
      }>
      <InputContainer isInputted={phoneNumber} isWorng={wrong}>
        <GetNumber
          keyboardType="numeric"
          maxLength={13}
          value={phoneNumber}
          onChangeText={text =>
            setPhoneNumber(
              text
                .replace(/[^0-9]/g, '')
                .replace(/^(\d{0,3})(\d{0,3}|\d{4})(\d{0,4})$/g, '$1-$2-$3')
                .replace(/(\-{1,2})$/g, ''),
            )
          }
        />
        {phoneNumber && (
          <XButton onPress={() => setPhoneNumber('')}>
            <Icons.XIcon />
          </XButton>
        )}
      </InputContainer>

      {wrong && (
        <WrongNumber>
          올바르지 않은 번호입니다. 번호를 다시 입력해 주세요.
        </WrongNumber>
      )}

      <JustifyFlexEnd>
        <BottomButton
          onPress={() => onPressHandler()}
          weight={7}
          size={17}
          disabled={!phoneNumber}
          isInputted={phoneNumber}>
          계속하기
        </BottomButton>
      </JustifyFlexEnd>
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
const GetNumber = styled.TextInput`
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
