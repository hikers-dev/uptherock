import {useEffect, useState} from 'react';
import styled from 'styled-components/native';
import Swiper from 'react-native-web-swiper';

import RequestService from '../../api/DatabaseApiController';
import {useAppContext} from '../../App';
import {setItemByString} from '../../api/AsyncStorage';
import {
  AGE,
  HEIGHT,
  IS_LOGINED,
  NICKNAME,
  PHONE_NUMBER,
  SEX,
  WEIGHT,
} from '../../constants/StorageKeys';
import {useSignUpContext} from '../../context/SignUpContext';
import {Text7Bold} from '../../components/FontText';

export default function LastScreen() {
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
  const [completeScreen, setCompleteScreen] = useState(true);

  useEffect(() => {
    const signUpApiPost = async () => {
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
    const setStorageItems = async () => {
      await setItemByString(IS_LOGINED, 'true');
      await setItemByString(NICKNAME, nickName);
      await setItemByString(PHONE_NUMBER, phoneNumber);
      await setItemByString(AGE, `${birthYear}${birthMonth}${birthDay}`);
      await setItemByString(SEX, gender);
      await setItemByString(HEIGHT, height.toString());
      await setItemByString(WEIGHT, weight.toString());
    };

    signUpApiPost();
    setStorageItems();

    setTimeout(() => {
      setCompleteScreen(false);
    }, 2000);
  }, []);

  return (
    <Conatiner>
      {completeScreen ? (
        <Background>
          <MainImage source={require('../../assets/UpTheRockIcon.png')} />
          <Text1>가입이 완료되셨네요!</Text1>
          <Text2>오르락과 함께 등산해볼까요?</Text2>
        </Background>
      ) : (
        <Swiper controlsEnabled={false}>
          <CustomImage source={require('../../assets/onboarding/image1.png')} />
          <CustomImage source={require('../../assets/onboarding/image2.png')} />
          <CustomImage source={require('../../assets/onboarding/image3.png')} />
          <CustomImage source={require('../../assets/onboarding/image4.png')} />
          <CustomImage source={require('../../assets/onboarding/image5.png')} />
          <CustomImage source={require('../../assets/onboarding/image6.png')} />
          <CustomImage source={require('../../assets/onboarding/image7.png')} />
          <CustomImage source={require('../../assets/onboarding/image8.png')} />
          <GetPressGesture onPress={() => setIsLogined(true)}>
            <CustomImage
              source={require('../../assets/onboarding/image9.png')}
            />
          </GetPressGesture>
        </Swiper>
      )}
    </Conatiner>
  );
}

const Conatiner = styled.View`
  flex: 1;
`;

const Background = styled.View`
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

const GetPressGesture = styled.Pressable`
  flex: 1;
`;
const CustomImage = styled.Image`
  width: 100%;
  height: 100%;
`;
