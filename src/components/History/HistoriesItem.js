import {useNavigation} from '@react-navigation/native';
import styled from 'styled-components/native';

import {HistoryScreen} from '../../constants/ScreenNames';
import {useHistoryContext} from '../../context/HistoryContext';
import Icons from '../../assets/svg';
import GlobalColor from '../../GlobalColor';
import {Text4Regular, Text6SemiBold} from '../FontText';

export default function HistoriesItem({id, date, route, locate, time, km, m}) {
  const {userNickname} = useHistoryContext();
  const navigation = useNavigation();

  const onPressHandler = () => {
    navigation.navigate(HistoryScreen.DETAIL, {
      userId: userNickname,
      id: id,
    });
  };

  return (
    <Container onPress={onPressHandler}>
      <RouteImage source={require('@/assets/test_images/minimap-route.png')} />

      <InfoContainer>
        <DateText>{date}</DateText>
        <RouteContainer>
          <Icons.ClimbingIcon />
          <RouteText>{route}</RouteText>
        </RouteContainer>
        <LocateText>{locate}</LocateText>
        <DetailInfoText>
          {time} ∙ {km}km ∙ {m}m
        </DetailInfoText>
      </InfoContainer>
    </Container>
  );
}

const Container = styled.Pressable`
  flex-direction: row;
  gap: 16px;
`;
const RouteImage = styled.Image`
  width: 100px;
  height: 100px;
  border-radius: 8px;
`;

const InfoContainer = styled.View`
  flex: 1;
  justify-content: space-around;
`;
const Text4Gray = styled(Text4Regular)`
  color: ${GlobalColor.GrayScale[80]};
  font-size: 13px;
  letter-spacing: -0.162px;
`;
const DateText = styled(Text4Gray)``;
const RouteContainer = styled.View`
  flex-direction: row;
  align-items: center;
  gap: 4px;
`;
const RouteText = styled(Text6SemiBold)`
  color: ${GlobalColor.GrayScale[130]};
  font-size: 16px;
  letter-spacing: -0.2px;
`;
const LocateText = styled(Text4Gray)``;
const DetailInfoText = styled(Text4Regular)`
  color: ${GlobalColor.GrayScale[130]};
  font-size: 12px;
  letter-spacing: -0.15px;
`;
