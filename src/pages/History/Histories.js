import {useEffect, useState} from 'react';
import {FlatList} from 'react-native';

import {useHistoryContext} from '../../context/HistoryContext';
import RequestService from '@/api/DatabaseApiController';
import mountain_data from '@/assets/datas/mountain_data';

import CommonStructure from '../../components/History/CommonStructure';
import HistoriesItem from '../../components/History/HistoriesItem';
import {secToHHMM} from '../../utils/timeUtils';

// TODO: 등산 기록이 아무것도 없으면 아무것도 없다는 느낌의 아이콘? 같은거 넣기
// TODO: 새로고침 넣기

export default function Histories() {
  const {userNickname} = useHistoryContext();
  const [userHistories, setUserHistories] = useState([]);
  const [page, setPage] = useState(1);

  useEffect(() => {
    // RequestService.getAllHiking('갓현우', 1, 10 * page)
    RequestService.getAllHiking(userNickname, 1, 10 * page)
      .then(req => setUserHistories(req.data.content))
      .catch(err =>
        console.log(
          `locate=[src/pages/History/Histories.js]: ${err.response.data}`,
        ),
      );
  }, [page]);

  const dateHandler = date =>
    `${date.getFullYear()}.${date.getMonth()}.${date.getDate()} ${date.getHours()}:${date.getMinutes()}`;

  const onEndReached = () => setPage(cur => cur + 1);

  return (
    <CommonStructure head={'등산 히스토리'}>
      <FlatList
        data={userHistories}
        keyExtractor={item => item.id.toString()}
        renderItem={({item}) => (
          <HistoriesItem
            id={item.id}
            date={dateHandler(new Date(item.hikeDate))} // 0000.00.00 00:00
            route={
              item.mountainName == '-'
                ? `사용자 지정 코스`
                : `${item.mountainName}-${
                    mountain_data[item.mountainId]?.peak_name || '알수없음'
                  }`
            }
            locate={mountain_data[item.mountainId]?.locate || '알수없음'}
            time={secToHHMM(item.totalTime)}
            km={(item.distance / 1000).toFixed(2)} // 이동거리
            m={item.accumulatedAltitude.toFixed(2)} // 누적고도
          />
        )}
        showsVerticalScrollIndicator={false}
        contentContainerStyle={{gap: 16, paddingBottom: 16}}
        style={{marginTop: 20}}
        onEndReached={onEndReached}
        onEndReachedThreshold={0.2}
        removeClippedSubviews={true}
      />
    </CommonStructure>
  );
}
