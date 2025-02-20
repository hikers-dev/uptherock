import React, {forwardRef, useEffect, useRef, useState} from 'react';
import {BackHandler} from 'react-native';
import {useNavigation} from '@react-navigation/native';
import styled from 'styled-components/native';

import {useSignUpContext} from '../../context/SignUpContext';
import {SignUpScreen} from '../../constants/ScreenNames';
import Icons from '../../assets/svg';
import GlobalColor from '../../GlobalColor';
import {GrayButton, WhiteButton} from '../../components/Buttons';

import CommonFormat from '../../components/SignUp/CommonFormat';

// TODO: 인풋을 감싸는 View 터치헤도 focusing 되게 하기
// L useRef, forwardRef 사용해야 할 것 같은데 왜 오류만 잔뜩이지?
// HMM: DatePicker 쓰는게 좋지 않을까? 싶음
// TODO: 뒤로가기 막기

export default function Birth() {
  const navigator = useNavigation();
  const {
    birthYear,
    birthMonth,
    birthDay,
    setBirthYear,
    setBirthMonth,
    setBirthDay,
  } = useSignUpContext();
  const [isInputted, setIsInputted] = useState(false);

  // useEffect(() => {
  //   BackHandler.addEventListener('hardwareBackPress', () => true);
  // }, []);

  useEffect(
    () =>
      setIsInputted(
        birthYear.length == 4 && birthMonth.length == 2 && birthDay.length == 2,
      ),
    [birthYear, birthMonth, birthDay],
  );

  const yearRef = useRef(null);
  const monthRef = useRef(null);
  const dayRef = useRef(null);

  return (
    <CommonFormat
      title={'생년월일을 입력해 주세요'}
      subTitle={
        '입력한 나이는 등산일지에서 다른 등산러들과 실적을 비교하고 교류하는 데 도움이 돼요. '
      }
      header={false}>
      <BirthDayContainer>
        <ItemBox
          length={4}
          placeholder={'YYYY '}
          value={birthYear}
          setValue={setBirthYear}
        />
        <ItemBox
          length={2}
          placeholder={'MM'}
          value={birthMonth}
          setValue={setBirthMonth}
        />
        <ItemBox
          length={2}
          placeholder={'DD'}
          value={birthDay}
          setValue={setBirthDay}
        />
      </BirthDayContainer>

      <JustifyFlexEnd>
        <SkipButton
          onPress={() => {
            setBirthYear('');
            setBirthMonth('');
            setBirthDay('');
            navigator.navigate(SignUpScreen.HEALTH);
          }}
          weight={7}
          size={17}>
          건너뛰기
        </SkipButton>

        <ContinueButton
          onPress={() => navigator.navigate(SignUpScreen.HEALTH)}
          weight={7}
          size={17}
          disabled={!isInputted}
          isInputted={isInputted}>
          계속하기
        </ContinueButton>
      </JustifyFlexEnd>
    </CommonFormat>
  );
}

// const ItemBox = forwardRef(({length, children}, ref) => {
//   return (
//     <ItemContainer onPress={() => ref?.current?.focus()}>
//       <DateText
//         ref={ref}
//         maxLength={length}
//         placeholder={children}
//         keyboardType="numeric"
//       />
//       <Icons.SingleArrowIcon
//         size={17}
//         color={GlobalColor.Main[90]}
//         rotate={-90}
//       />
//     </ItemContainer>
//   );
// });

const ItemBox = ({length, placeholder, value, setValue}) => {
  return (
    <ItemContainer>
      <DateText
        maxLength={length}
        placeholder={placeholder}
        keyboardType="numeric"
        value={value}
        onChangeText={text => setValue(text)}
      />
      <Icons.SingleArrowIcon
        size={17}
        color={GlobalColor.Main[90]}
        rotate={-90}
      />
    </ItemContainer>
  );
};

const BirthDayContainer = styled.View`
  flex-direction: row;
  margin-top: 40px;
  gap: 5px;
`;
const ItemContainer = styled.Pressable`
  height: 46px;
  flex-direction: row;
  justify-content: center;
  align-items: center;
  padding: 0 10px;
  border-radius: 20px;
  background: rgba(238, 249, 239, 0.5);
  gap: 6px;
  overflow: visible;
`;
const DateText = styled.TextInput.attrs({
  placeholderTextColor: 'rgba(52, 130, 58, 0.5)',
})`
  font-family: 'Pretendard-Regular';
  font-weight: 400;
  font-size: 20px;
  color: ${GlobalColor.black};
  border-bottom-width: 1px;
  border-bottom-color: ${GlobalColor.Main[90]};
  padding: 0;
  margin-bottom: 5px;
`;

const JustifyFlexEnd = styled.KeyboardAvoidingView`
  flex: 1;
  flex-direction: row;
  align-items: flex-end;
  justify-content: center;
  margin-bottom: 20px;
`;
const SkipButton = styled(WhiteButton)`
  flex: 1;
  border-radius: 100px;
  height: 54px;
  margin: 10px 20px;
`;
const ContinueButton = styled(GrayButton)`
  flex: 1;
  border-radius: 100px;
  height: 54px;
  margin: 10px 20px;
  background-color: ${props =>
    props.isInputted ? GlobalColor.Main.main : GlobalColor.GrayScale[50]};
`;
