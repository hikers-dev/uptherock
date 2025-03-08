import {useSafeAreaInsets} from 'react-native-safe-area-context';
import {useEffect} from 'react';
import styled from 'styled-components/native';

import RequestService from '@/api/DatabaseApiController';
import {ResultProvider, useResultContext} from '../../context/ResultContext';
import GlobalColor from '../../GlobalColor';
import mountain_data from '@/assets/datas/mountain_data';

import HeaderBox from '../../components/HeaderBox';
import CourseInfo from '../../components/Result/CourseInfo';
import ActivityInfo from '../../components/Result/ActivityInfo';
import UpTheRockBall from '../../components/Result/UpTheRockBall';
import CourseReview from '../../components/Result/CourseReview';
import Complete from '../../components/Result/Complete';

function Detail({userId, id}) {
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

  useEffect(() => {
    // RequestService.getHikingbyId('갓현우', id)
    RequestService.getHikingbyId(userId, id)
      .then(req => {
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
      })
      .catch(err =>
        console.log(
          `locate=[src/pages/History/Detail.js]: ${err.response.data}`,
        ),
      );
  }, []);

  return (
    <Container
      style={{
        paddingTop: insets.top,
        paddingRight: insets.right,
        paddingBottom: insets.bottom,
        paddingLeft: insets.left,
      }}>
      <HeaderBox head={'등산 히스토리'} isShareButton={true} />

      <ContentsContainer scrollEnabled={scrollAble}>
        <Complete isHistory={true} />

        <CourseInfo />

        <ActivityInfo />

        {isCompleted ? <UpTheRockBall isHisotry={true} /> : <></>}

        <CourseReview id={id} />
      </ContentsContainer>
    </Container>
  );
}

export default function Wrapper({route}) {
  const {userId, id} = route.params;

  return (
    <ResultProvider>
      <Detail userId={userId} id={id} />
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
