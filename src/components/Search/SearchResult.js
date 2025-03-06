import {FlatList} from 'react-native';
import {useNavigation} from '@react-navigation/native';
import styled from 'styled-components/native';

import {SEARCH_MOUNTAIN} from '../../constants/StorageKeys';
import {HomeScreen} from '../../constants/ScreenNames';
import {handleRecentSearch} from '../../api/AsyncStorage';
import mountain_data from '@/assets/datas/mountain_data';
import GlobalColor from '../../GlobalColor';
import {Text4Regular, Text6SemiBold, Text7Bold} from '../FontText';
import Icons from '../../assets/svg';

const Item = ({item}) => {
  const navigation = useNavigation();

  const onPress = () => {
    console.log(`${item.name} onPress`);
    handleRecentSearch(SEARCH_MOUNTAIN, item.name);
    navigation.navigate(HomeScreen.MOUNTAIN, {mountainId: item.id});
  };

  return (
    <ItemContainer onPress={onPress}>
      <ItemImage source={require('../../assets/test_images/mountain-1.png')} />

      <InfoContainer>
        <MountainName>{item.name}</MountainName>
        {/* 이거 정상이름이 아니라 코스 이름이 들어가는거네 */}
        <MountainPeakName>{item.peak_name}</MountainPeakName>
        <DetailInfoContainer>
          <DetailInfoText>2시간30분 ∙ 어려움 ∙ </DetailInfoText>
          <Icons.StarIcon size={12} color={GlobalColor.Main.main} />
          <DetailInfoText>4</DetailInfoText>
        </DetailInfoContainer>
      </InfoContainer>
    </ItemContainer>
  );
};

export default function SearchResult({search}) {
  const filtered_data = mountain_data
    .slice(1)
    .filter(item => item.name.includes(search));

  return (
    <Container>
      <TextContainer>
        <ResultText>검색결과</ResultText>
        <ResultNumber>총 {filtered_data.length}건</ResultNumber>
      </TextContainer>

      <FlatList
        data={filtered_data}
        renderItem={({item}) => <Item item={item} />}
        keyExtractor={item => item.id.toString()}
        contentContainerStyle={{
          gap: 12,
          paddingBottom: 12,
        }}
        showsVerticalScrollIndicator={false}
      />
    </Container>
  );
}

const Container = styled.View`
  flex: 1;
  margin-top: 36px;
`;

const TextContainer = styled.View`
  display: flex;
  flex-direction: row;
  align-items: flex-end;
  bottom: 20px;
  gap: 8px;
`;
const ResultText = styled(Text7Bold)`
  color: ${GlobalColor.GrayScale[130]};
  font-size: 20px;
  letter-spacing: -0.25px;
`;
const ResultNumber = styled(Text6SemiBold)`
  color: ${GlobalColor.GrayScale[60]};
  font-size: 15px;
  letter-spacing: -0.187px;
`;

const ItemContainer = styled.Pressable`
  flex-direction: row;
  gap: 16px;
  align-items: center;
`;

const ItemImage = styled.Image`
  width: 100px;
  height: 100px;
  border-radius: 4px;
`;

const InfoContainer = styled.View`
  gap: 5px;
`;
const MountainName = styled(Text6SemiBold)`
  color: ${GlobalColor.GrayScale[60]};
  font-size: 13px;
  letter-spacing: -0.162px;
`;
const MountainPeakName = styled(Text7Bold)`
  color: ${GlobalColor.GrayScale[110]};
  font-size: 15px;
  letter-spacing: -0.187px;
`;
const DetailInfoContainer = styled.View`
  flex-direction: row;
  align-items: center;
`;
const DetailInfoText = styled(Text4Regular)`
  color: ${GlobalColor.GrayScale[130]};
  font-size: 12px;
  letter-spacing: -0.15px;
`;
