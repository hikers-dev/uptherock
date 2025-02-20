import React, {useEffect, useState} from 'react';
import {useNavigation} from '@react-navigation/native';
import styled from 'styled-components/native';

import {useSignUpContext} from '../../context/SignUpContext';
import {SignUpScreen} from '../../constants/ScreenNames';
import GlobalColor from '../../GlobalColor';
import {Text5Medium, Text7Bold} from '../../components/FontText';
import {GrayButton, WhiteButton} from '../../components/Buttons';

import CommonFormat from '../../components/SignUp/CommonFormat';

// TODO: 인풋을 감싸는 View 터치헤도 focusing 되게 하기

export default function Birth() {
  const navigator = useNavigation();
  const {height, setHeight, weight, setWeight} = useSignUpContext();
  const [isInputted, setIsInputted] = useState(false);

  useEffect(
    () => setIsInputted(height.length >= 3 && weight.length >= 2),
    [height, weight],
  );

  return (
    <CommonFormat
      title={'운동 측정을 위해 정보가 필요해요'}
      subTitle={
        '정확한 활동 칼로리 측정을 위해 키 및 몸무게 데이터가 필요해요.'
      }>
      <ItemsContainer>
        <ItemBox text={'키'} value={height} setValue={setHeight} unit={'cm'} />
        <ItemBox
          text={'몸무게'}
          value={weight}
          setValue={setWeight}
          unit={'kg'}
        />
      </ItemsContainer>

      <JustifyFlexEnd>
        <SkipButton
          onPress={() => {
            setHeight('');
            setWeight('');
            navigator.navigate(SignUpScreen.GENDER);
          }}
          weight={7}
          size={17}>
          건너뛰기
        </SkipButton>

        <ContinueButton
          onPress={() => navigator.navigate(SignUpScreen.GENDER)}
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

const ItemBox = ({text, value, setValue, unit}) => {
  return (
    <ItemContainer>
      <TEXT>{text}</TEXT>
      <ValueContainer>
        <Input
          maxLength={3}
          keyboardType="numeric"
          value={value}
          onChangeText={text => setValue(text)}
        />
        <UnitText>{unit}</UnitText>
      </ValueContainer>
    </ItemContainer>
  );
};

const ItemsContainer = styled.View`
  margin-top: 40px;
  gap: 39px;
`;

const ItemContainer = styled.View`
  gap: 20px;
`;
const TEXT = styled(Text7Bold)`
  color: ${GlobalColor.black};
  font-size: 20px;
`;
const ValueContainer = styled.Pressable`
  width: 107px;
  height: 46px;
  flex-direction: row;
  justify-content: center;
  align-items: center;
  padding: 0 10px;
  border-radius: 20px;
  background: rgba(238, 249, 239, 0.5);
  gap: 6px;
`;
const Input = styled.TextInput`
  width: 50%;
  text-align: center;
  font-family: 'Pretendard-Regular';
  font-weight: 400;
  font-size: 20px;
  color: ${GlobalColor.black};
  border-bottom-width: 1px;
  border-bottom-color: ${GlobalColor.Main[90]};
  padding: 0;
  margin-bottom: 5px;
`;
const UnitText = styled(Text5Medium)`
  color: ${GlobalColor.black};
  font-size: 20px;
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
