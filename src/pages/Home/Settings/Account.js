import {useSafeAreaInsets} from 'react-native-safe-area-context';
import {Alert} from 'react-native';
import styled from 'styled-components/native';

import RequestService from '../../../api/DatabaseApiController';
import {useAppContext} from '../../../App';
import {IS_LOGINED, NICKNAME} from '../../../constants/StorageKeys';
import {getItemByString, setItemByString} from '../../../api/AsyncStorage';
import Icons from '../../../assets/svg';
import GlobalColor from '../../../GlobalColor';
import {Text4Regular} from '../../../components/FontText';

import HeaderBox from '../../../components/HeaderBox';

export default function Settings() {
  const insets = useSafeAreaInsets();
  const {setIsLogined} = useAppContext();

  const signOut = () => {
    Alert.alert('주의', '정말 로그아웃 하시겠습니까?', [
      {text: '취소'},
      {
        text: '로그아웃',
        onPress: async () => {
          await setItemByString(IS_LOGINED, 'false');
          setIsLogined(false);
        },
      },
    ]);
  };

  const DeleteID = async () => {
    const userId = await getItemByString(NICKNAME);

    Alert.alert(
      '경고',
      '정말 탈퇴하시겠습니까?\n모든 회원 정보가 삭제됩니다.',
      [
        {text: '취소'},
        {
          text: '회원 탈퇴',
          onPress: async () => {
            RequestService.deleteUserID(userId).catch(err =>
              console.log(
                `[src/pages/Home/Settings/Account.js] deleteUserID error: ${err}`,
              ),
            );

            // Sign Out
            await setItemByString(IS_LOGINED, 'false');
            setIsLogined(false);
          },
        },
      ],
    );
  };

  return (
    <Container>
      <HeaderBox
        head="계정관리"
        style={{backgroundColor: 'white', paddingTop: insets.top + 12}}
      />

      <CustomButton text="로그아웃" onPress={signOut} />
      <CustomButton text="탈퇴하기" onPress={DeleteID} />
    </Container>
  );
}

const CustomButton = ({text, onPress}) => {
  const ButtonBox = styled.Pressable`
    flex-direction: row;
    align-items: center;
    justify-content: space-between;
    padding: 16px 20px;
    background-color: white;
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
