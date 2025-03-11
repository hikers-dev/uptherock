import {useNavigation} from '@react-navigation/native';
import styled from 'styled-components/native';

import {HomeScreen} from '../../constants/ScreenNames';
import {Text7Bold} from '../FontText';
import GlobalColor from '../../GlobalColor';

import Icons from '../../assets/svg';

export default function Header() {
  const navigation = useNavigation();

  return (
    <Container>
      <MainName>
        <MainIcon source={require('../../assets/UpTheRockIcon.png')} />
        <UpTheRock>오르락</UpTheRock>
      </MainName>
      <ButtonsContainer>
        {/* <ProfileButton onPress={() => console.log('profile')}></ProfileButton>
        <NotificationButton onPress={() => console.log('notification')}>
          <Icons.NotificationIcon />
        </NotificationButton> */}
        <SettingsButton
          onPress={() => navigation.navigate(HomeScreen.SETTINGS)}>
          <Icons.SettingsIcon />
        </SettingsButton>
      </ButtonsContainer>
    </Container>
  );
}

const Container = styled.View`
  display: flex;
  width: 100%;
  padding: 12px 0;
  align-items: center;
  gap: 16px;
  justify-content: space-between;
  flex-direction: row;
`;

const MainName = styled.View`
  display: inline-flex;
  justify-content: center;
  /* align-items: center; */
  align-items: flex-end;
  gap: 3.31px;
  flex-direction: row;
`;
const UpTheRock = styled(Text7Bold)`
  color: ${GlobalColor.Main[100]};
  text-align: center;
  font-size: 24px;
  letter-spacing: -0.3px;
`;
const MainIcon = styled.Image`
  width: 30.69px;
  height: 30.15px;
`;

const ButtonsContainer = styled.View`
  align-items: center;
  flex-direction: row;
`;
const CustomButton = styled.Pressable`
  display: flex;
  width: 24px;
  height: 24px;
  margin: 0 6px;
  justify-content: center;
  align-items: center;
`;
const ProfileButton = styled(CustomButton)`
  // css다 지우고 프로필 이미지 불러와야함
  display: flex;
  justify-content: center;
  align-items: center;
  gap: 2px;
  flex-shrink: 0;

  border-radius: 99px;
  background: ${GlobalColor.Main[80]};
`;
const NotificationButton = styled(CustomButton)``;
const SettingsButton = styled(CustomButton)`
  margin-right: 0;
`;
