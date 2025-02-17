import {useNavigation} from '@react-navigation/native';
import styled from 'styled-components/native';

import {useSignUpContext} from '../../context/SignUpContext';
import {SignUpScreen} from '../../constants/ScreenNames';
import Icons from '../../assets/svg';
import GlobalColor from '../../GlobalColor';
import {Text7Bold} from '../../components/FontText';
import {GrayButton} from '../../components/Buttons';

import CommonFormat from '../../components/SignUp/CommonFormat';

export default function Gender() {
  const navigator = useNavigation();
  const {gender, setGender} = useSignUpContext();

  const onPressHandler = () => {
    navigator.navigate(SignUpScreen.NICKNAME);
  };

  const OptionItem = ({text}) => (
    <ItemContainer onPress={() => setGender(text)} isSelected={text == gender}>
      <ItemText>{text}</ItemText>
      <Icons.RadioCircleIcon checked={text == gender} />
    </ItemContainer>
  );

  return (
    <CommonFormat
      title={'성별을 선택해 주세요'}
      subTitle={
        '입력한 성별은 등산일지에서 다른 등산러들과 실적을 비교하고 교류하는 데 도움이 돼요.'
      }>
      <OptionsContainer>
        <OptionItem text={'남성'} />
        <OptionItem text={'여성'} />
        <OptionItem text={'Other'} />
      </OptionsContainer>
      <JustifyFlexEnd>
        <BottomButton
          onPress={() => onPressHandler()}
          weight={7}
          size={17}
          disabled={gender == ''}
          isSelected={gender != ''}>
          계속하기
        </BottomButton>
      </JustifyFlexEnd>
    </CommonFormat>
  );
}

const OptionsContainer = styled.View`
  margin-top: 40px;
  gap: 14px;
`;

const ItemContainer = styled.Pressable`
  display: flex;
  flex-direction: row;
  height: 54px;
  padding: 0 20px;
  justify-content: space-between;
  align-items: center;

  border-radius: 10px;
  border-width: 1px;
  border-color: ${props =>
    props.isSelected ? GlobalColor.Main.main : GlobalColor.GrayScale[35]};
`;
const ItemText = styled(Text7Bold)`
  color: ${GlobalColor.GrayScale[125]};
  font-size: 17px;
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
    props.isSelected ? GlobalColor.Main.main : GlobalColor.GrayScale[50]};
`;
