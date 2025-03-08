import {useSafeAreaInsets} from 'react-native-safe-area-context';
import {useEffect, useState} from 'react';
import styled from 'styled-components/native';

import mountain_data from '../../assets/datas/mountain_data';
import {NICKNAME} from '@/constants/StorageKeys';
import {
  getItemByString,
  handleAddBadge,
  setItemByObject,
} from '../../api/AsyncStorage';
import RequestService from '@/api/DatabaseApiController';
import {ResultProvider, useResultContext} from '../../context/ResultContext';
import GlobalColor from '../../GlobalColor';
import HeaderBox from '../../components/HeaderBox';

import CourseInfo from '../../components/Result/CourseInfo';
import ActivityInfo from '../../components/Result/ActivityInfo';
import UpTheRockBall from '../../components/Result/UpTheRockBall';
import CourseReview from '../../components/Result/CourseReview';
import Complete from '../../components/Result/Complete';

function Result() {
  const insets = useSafeAreaInsets();
  const {
    scrollAble,
    setMountainName,
    setMountainPeakName,
    setClimbDate,
    setGeojsonCoordinates,
    setDistance,
    setSpeed,
    setCaloriesBurned,
    setTotalTime,
    setRestTime,
    setAccumulatedAltitude,
    setIsCompleted,
    isCompleted,
  } = useResultContext();
  const [userNickname, setUserNickname] = useState('');
  const [dataId, setDataId] = useState('');

  useEffect(() => {
    const fetchNickname = async () => {
      const result = await getItemByString(NICKNAME);
      setUserNickname(result);
    };
    fetchNickname();
  }, []);

  useEffect(() => {
    RequestService.getRecentHiking(userNickname)
      .then(async req => {
        const data = req.data;
        setMountainName(data.mountainName);
        setMountainPeakName(mountain_data[data.mountainId]?.peak_name);
        const date = new Date(data.hikeDate);
        setClimbDate(
          `${date.getFullYear()}년 ${
            date.getMonth() + 1
          }월 ${date.getDate()}일 ${
            ['일', '월', '화', '수', '목', '금', '토'][date.getDay()]
          }요일 ${date.getHours()}:${date.getMinutes()}`,
        ); // 0000년 00월 00일 0요일 00:00
        setGeojsonCoordinates(data.geoJsonCoordinates);
        setDistance(data.distance); // m 기준
        setSpeed(data.speed); // km/h 기준
        setCaloriesBurned(data.caloriesBurned);
        setTotalTime(data.totalTime); // 초 기준
        setRestTime(data.restTime); // 초 기준
        setAccumulatedAltitude(data.accumulatedAltitude); // m 기준
        setIsCompleted(data.isCompleted);
        setDataId(data.id);
        if (data.isCompleted)
          await handleAddBadge({
            id: data.mountainId,
            date: `${date.getFullYear()}.${date.getMonth()}.${date.getDate()}`,
          });
      })
      .catch(err => console.log(`locate=[src/pages/Map/Result.js]: ${err}`));
  }, [userNickname]);

  return (
    <Container
      style={{
        paddingTop: insets.top,
        paddingRight: insets.right,
        paddingBottom: insets.bottom,
        paddingLeft: insets.left,
      }}>
      {/* 돌아가기버튼 막거나 누르면 홈으로 돌아가게 해야됨 */}
      <HeaderBox head={'등산 결과 확인'} isShareButton={true} />

      <ContentsContainer scrollEnabled={scrollAble}>
        <Complete />

        <CourseInfo />

        <ActivityInfo />

        {isCompleted ? <UpTheRockBall /> : <></>}

        <CourseReview id={dataId} />
      </ContentsContainer>
    </Container>
  );
}

export default function Wrapper() {
  return (
    <ResultProvider>
      <Result />
    </ResultProvider>
  );
}

const Container = styled.View`
  flex: 1;
  background: ${GlobalColor.GrayScale[20]};
`;

const ContentsContainer = styled.ScrollView.attrs({
  showsVerticalScrollIndicator: false,
  contentContainerStyle: {
    gap: 16,
    alignItems: 'center',
    paddingBottom: 16,
  },
})`
  padding: 0 16px;
`;
