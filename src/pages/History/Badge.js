/** react-native-gesture-handler 가 좋다는 소문이 있어~ */
import {FlatList} from 'react-native';
import styled from 'styled-components/native';

import mountain_data from '@/assets/datas/mountain_data';
import GlobalColor from '../../GlobalColor';

import CommonStructure from '../../components/History/CommonStructure';
import {Text7Bold} from '../../components/FontText';

export default function Badge() {
  /** 요기 ASYNCSTORAGE로 관리하는거 만들어야함 */
  const earnedBadgesIndex = [1, 5, 8];

  const sortedDatas = datas => {
    const earnedBadges = [];
    const unearnedBadges = [];

    datas.forEach(item => {
      if (!item.badge);
      else if (earnedBadgesIndex.includes(item.id)) earnedBadges.push(item);
      else unearnedBadges.push(item);
    });

    return earnedBadges.concat(unearnedBadges);
  };

  return (
    <CommonStructure head={'배지함'}>
      <FlatList
        data={sortedDatas(mountain_data)}
        keyExtractor={item => item.id.toString()}
        numColumns={3}
        renderItem={({item}) => (
          <ItemContainer>
            {/* 아 뭔가 최적화하고싶다. 계속 includes 검사하는게 맘에 안듬 */}
            {earnedBadgesIndex.includes(item.id) ? (
              <>
                <CustomImage source={item.badge} />
                <NameText>{item.name}</NameText>
                <DateText>00.00.00 획득</DateText>
              </>
            ) : (
              <CustomImage source={item.badge} style={{opacity: 0.3}} />
            )}
          </ItemContainer>
        )}
        showsVerticalScrollIndicator={false}
        columnWrapperStyle={{
          justifyContent: 'flex-start',
          alignSelf: 'center',
        }}
        style={{marginTop: 20}}
      />
    </CommonStructure>
  );
}

const ItemContainer = styled.View`
  flex: 1;
  width: 90px;
  height: 110px;
  margin: 20px;
  align-items: center;
`;
const CustomImage = styled.Image`
  width: 80px;
  height: 90px;
`;
const NameText = styled(Text7Bold)`
  color: black;
  font-size: 13px;
  letter-spacing: -0.138px;
`;
const DateText = styled(Text7Bold)`
  color: ${GlobalColor.GrayScale[60]};
  font-size: 9px;
  letter-spacing: -0.1px;
`;
