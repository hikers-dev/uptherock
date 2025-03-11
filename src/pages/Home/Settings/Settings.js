import {useSafeAreaInsets} from 'react-native-safe-area-context';
import {useNavigation} from '@react-navigation/native';
import styled from 'styled-components/native';

import {HomeScreen} from '../../../constants/ScreenNames';
import Icons from '../../../assets/svg';
import GlobalColor from '../../../GlobalColor';
import {Text4Regular, Text5Medium} from '../../../components/FontText';

import HeaderBox from '../../../components/HeaderBox';

export default function Settings() {
  const insets = useSafeAreaInsets();
  const navigation = useNavigation();

  return (
    <Container>
      <HeaderBox
        head="설정"
        style={{backgroundColor: 'white', paddingTop: insets.top + 12}}
      />

      <SettingsContainer head="계정 설정">
        <CustomButton
          text="계정 관리"
          onPress={() => navigation.navigate(HomeScreen.ACCOUNT)}
        />
      </SettingsContainer>

      <CustomImage source={require('@/assets/test_images/b.png')} />
    </Container>
  );
}

const SettingsContainer = ({head, children}) => {
  const BoxContainer = styled.View`
    padding: 15px 16px 0 16px;
    background-color: white;
  `;
  const HeadText = styled(Text5Medium)`
    color: ${GlobalColor.GrayScale[80]};
    font-size: 14px;
    letter-spacing: -0.175px;
  `;

  return (
    <BoxContainer>
      <HeadText>{head}</HeadText>
      {children}
    </BoxContainer>
  );
};

const CustomButton = ({text, onPress}) => {
  const ButtonBox = styled.Pressable`
    flex-direction: row;
    align-items: center;
    justify-content: space-between;
    padding: 16px 4px;
  `;
  const ButtonText = styled(Text4Regular)`
    color: ${GlobalColor.GrayScale[130]};
    font-size: 16px;
    letter-spacing: -0.2px;
  `;

  return (
    <ButtonBox onPress={onPress}>
      <ButtonText>{text}</ButtonText>
      <Icons.SingleArrowIcon
        color={GlobalColor.GrayScale[60]}
        size={16}
        rotate={180}
      />
    </ButtonBox>
  );
};

const Container = styled.View`
  flex: 1;
  background: ${GlobalColor.GrayScale[10]};
`;

const CustomImage = styled.Image`
  position: absolute;
  width: 116px;
  height: 54px;
  flex-shrink: 0;

  bottom: 60px;
  left: 50%;
  transform: translate(-58px, 0);
`;
