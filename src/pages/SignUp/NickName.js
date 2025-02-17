import {useState} from 'react';
import {useNavigation} from '@react-navigation/native';
import styled from 'styled-components/native';

import RequestService from '../../api/DatabaseApiController';
import {useSignUpContext} from '../../context/SignUpContext';
import {SignUpScreen} from '../../constants/ScreenNames';
import Icons from '../../assets/svg';
import GlobalColor from '../../GlobalColor';
import {Text4Regular, Text9Black} from '../../components/FontText';
import {GrayButton} from '../../components/Buttons';

import CommonFormat from '../../components/SignUp/CommonFormat';

export default function NickName() {
  const navigator = useNavigation();
  const {nickName, setNickName} = useSignUpContext();
  const [isDuplicated, setIsDuplicated] = useState(false);

  const onPressHandler = () => {
    RequestService.duplicatedNicknameGet(nickName)
      .then(req => {
        if (req.data == '닉네임 사용 가능')
          navigator.navigate(SignUpScreen.CONTRACT);
        else if (req.data == '닉네임 사용 불가능(중복)') setIsDuplicated(true);
      })
      .catch(err => console.log(err.response.data));
  };

  return (
    <CommonFormat
      title={'멋진 별명을 만들어볼까요?'}
      subTitle={'프로필에 표시되는 이름이에요.'}>
      <InputContainer isInputted={nickName} isDuplicate={isDuplicated}>
        <GetNickName
          placeholder="최대 10자"
          maxLength={10}
          value={nickName}
          onChangeText={text => setNickName(text.replace(' ', ''))}
        />
        {nickName && (
          <XButton onPress={() => setNickName('')}>
            <Icons.XIcon />
          </XButton>
        )}
      </InputContainer>

      {isDuplicated && (
        <Duplicated>중복된 닉네임이에요. 다시 입력해 주세요.</Duplicated>
      )}

      <JustifyFlexEnd>
        <BottomText>나중에 변경할 수 있어요. 편하게 입력해 주세요.</BottomText>
        <BottomButton
          onPress={() => onPressHandler()}
          weight={7}
          size={17}
          disabled={!nickName}
          isInputted={nickName}>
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
    props.isDuplicate
      ? GlobalColor.red
      : props.isInputted
      ? GlobalColor.Main.main
      : GlobalColor.GrayScale[45]};
  margin-bottom: 14px;
`;
const GetNickName = styled.TextInput.attrs({
  placeholderTextColor: GlobalColor.GrayScale[45],
})`
  color: ${GlobalColor.GrayScale[125]};
  flex: 1;
  font-family: 'Pretendard-Regular';
  font-size: 19px;
  font-weight: 500;
`;
const XButton = styled.Pressable``;

const Duplicated = styled(Text4Regular)`
  color: ${GlobalColor.red};
  font-size: 12px;
`;

const JustifyFlexEnd = styled.KeyboardAvoidingView`
  flex: 1;
  justify-content: flex-end;
  margin-bottom: 20px;
`;
const BottomText = styled(Text9Black)`
  color: ${GlobalColor.GrayScale[115]};
  font-size: 13px;
  text-align: center;
  margin-bottom: 10px;
`;
const BottomButton = styled(GrayButton)`
  border-radius: 100px;
  height: 54px;
  background-color: ${props =>
    props.isInputted ? GlobalColor.Main.main : GlobalColor.GrayScale[50]};
`;
