/** react-native-gesture-handler 가 좋다는 소문이 있어~ */
import {FlatList} from 'react-native';
import styled from 'styled-components/native';

import {useHistoryContext} from '../../context/HistoryContext';
import mountain_data from '@/assets/datas/mountain_data';
import GlobalColor from '../../GlobalColor';
import {Text7Bold} from '../../components/FontText';

import CommonStructure from '../../components/History/CommonStructure';

export default function Badge() {
  const {earnedBadges} = useHistoryContext();
  const earnedBadgesList = earnedBadges.map(item => item.id);

  const sortedDatas = datas => {
    const earned = [];
    const unearned = [];

    datas.forEach(item => {
      const index = earnedBadgesList.indexOf(item.id);

      if (!item.badge);
      else if (index >= 0)
        earned.push({
          data: item,
          date: earnedBadges[index].date,
        });
      else unearned.push({data: item});
    });

    return earned.concat(unearned);
  };

  return (
    <CommonStructure head={'배지함'}>
      <FlatList
        data={sortedDatas(mountain_data)}
        keyExtractor={item => item.data.id.toString()}
        numColumns={3}
        renderItem={({item}) => (
          <ItemContainer>
            {/* 아 뭔가 최적화하고싶다. 계속 includes 검사하는게 맘에 안듬 */}
            {earnedBadgesList?.includes(item.data.id) ? (
              <>
                <CustomImage source={item.data.badge} />
                <NameText>{item.data.name}</NameText>
                <DateText>{item.date} 획득</DateText>
              </>
            ) : (
              <CustomImage source={item.data.badge} style={{opacity: 0.3}} />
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
