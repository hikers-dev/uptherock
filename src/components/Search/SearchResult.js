import {useState} from 'react';
import {FlatList} from 'react-native';
import {useNavigation} from '@react-navigation/native';
import styled from 'styled-components/native';

import GlobalColor from '../../GlobalColor';
import {HomeScreen} from '../../constants/ScreenNames';
import {Text5Medium, Text6SemiBold, Text7Bold} from '../FontText';
import {SEARCH_MOUNTAIN} from '../../constants/StorageKeys';
import {handleRecentSearch} from '../../api/AsyncStorage';

const MOUNTAIN_DATA = [
  {
    id: 1,
    name: '응봉산',
    description: '산쟁이들의 서울 아경 명소',
    img: require('../../assets/test_images/mountain-1.png'),
  },
  {
    id: 2,
    name: '북한산',
    description: '북한산 description',
    img: require('../../assets/test_images/mountain-1.png'),
  },
  {id: 3, name: '1', description: '청계산 description'},
  {id: 4, name: '2', description: '청계산 description'},
  {id: 5, name: '3', description: '청계산 description'},
  {id: 6, name: '4', description: '청계산 description'},
  {id: 7, name: '5', description: '청계산 description'},
  {id: 8, name: '6', description: '청계산 description'},
  {id: 9, name: '7', description: '청계산 description'},
  {id: 10, name: '8', description: '청계산 description'},
  {id: 11, name: '9', description: '아차산 description'},
  {id: 12, name: '0', description: '아차산 description'},
  {id: 13, name: '-', description: '아차산 description'},
  {id: 14, name: '=', description: '아차산 description'},
];

const Item = ({item, height}) => {
  const navigation = useNavigation();

  const onPress = () => {
    console.log(`${item.name} onPress`);
    handleRecentSearch(SEARCH_MOUNTAIN, item.name);
    navigation.navigate(HomeScreen.MOUNTAIN, {mountainId: item.id});
  };

  return (
    <ItemContainer onPress={onPress}>
      {item.img && <ItemImage source={item.img} style={{height: height}} />}

      <ItemTextContainer>
        <ItemName>{item.name}</ItemName>
        {item.description && (
          <ItemDescription>{item.description}</ItemDescription>
        )}
      </ItemTextContainer>
    </ItemContainer>
  );
};

export default function SearchResult({search}) {
  const [height, setHeight] = useState(0);

  const onLayout = e => {
    // 17:10 비율
    setHeight((e.nativeEvent.layout.width * 10) / 17);
  };

  return (
    <Container onLayout={onLayout}>
      <TextContainer>
        <ResultText>검색결과</ResultText>
        <ResultNumber>총 {MOUNTAIN_DATA.length}건</ResultNumber>
      </TextContainer>

      <FlatList
        data={MOUNTAIN_DATA}
        renderItem={({item}) => <Item item={item} height={height} />}
        keyExtractor={item => item.id.toString()}
        contentContainerStyle={{
          gap: 12,
          bottom: 12,
        }}
        showsVerticalScrollIndicator={false}
        onEndReached={() => console.log('onEndReached')}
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
  display: flex;
  border: 1px solid ${GlobalColor.GrayScale[30]};
`;

const ItemTextContainer = styled.View`
  display: flex;
  flex-direction: row;
  align-items: center;
  padding: 7px;
  gap: 9px;
`;

const ItemName = styled(Text7Bold)`
  color: ${GlobalColor.GrayScale[110]};
  font-size: 15px;
  letter-spacing: -0.187px;
`;

const ItemDescription = styled(Text5Medium)`
  color: ${GlobalColor.GrayScale[70]};
  font-size: 14px;
  letter-spacing: -0.175px;
`;

const ItemImage = styled.Image`
  /* position: absolute; */

  width: 100%;
  height: 200px;
`;
