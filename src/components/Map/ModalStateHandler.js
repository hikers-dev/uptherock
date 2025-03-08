import {useState, useEffect} from 'react';
import {useNavigation} from '@react-navigation/native';
import styled, {css} from 'styled-components/native';

import mountain_data from '../../assets/datas/mountain_data';
import RequestService from '../../api/DatabaseApiController';
import {getItemByString} from '../../api/AsyncStorage';
import {NICKNAME} from '../../constants/StorageKeys';
import {MapScreen} from '../../constants/ScreenNames';
import {MapState, ModalState} from '../../constants/Map';
import {useMapContext} from '../../context/MapContext';
import Icons from '../../assets/svg';
import GlobalColor from '../../GlobalColor';
import {Text5Medium} from '../FontText';

import {GrayButton, GreenButton} from '../Buttons';
import GreenBoxModal from './GreenBoxModal';
import GreenBoxOption from './GreenBoxOption';
import {calculateDistance} from '../../utils/hikingUtils';
import {calculateHikingCalories} from '../../utils/hikingUtils';

export default function ModalStateHandler() {
  const navigation = useNavigation();
  const {
    setState,
    modalState,
    setModalState,
    isCertificated,
    setLocation,
    location,
    totalTime,
    restTime,
    totalDistance,
    totalAltitude,
    setTotalCalories,
    userLocation,
    mountainId,
    setMountainId,
    locationHistory,
    averageSpeed,
    totalCalories,
    setTotalAltitude,
    setTotalDistance,
    setTotalTime,
    setRestTime,
  } = useMapContext();
  const [userNickname, setUserNickname] = useState('');

  useEffect(() => {
    const fetchNickname = async () => {
      const result = await getItemByString(NICKNAME);
      setUserNickname(result);
    };
    fetchNickname();
  }, []);

  const handleClimbComplete = () => {
    const weight = 70; // 사용자의 몸무게를 가져와야 함
    const hikingCalories = calculateHikingCalories(totalTime, weight);
    setTotalCalories(hikingCalories);

    const now = new Date();
    const utc = now.getTime() + now.getTimezoneOffset() * 60 * 1000;
    const koreaTimeDiff = 9 * 60 * 60 * 1000;
    const korNow = new Date(utc + koreaTimeDiff);

    RequestService.postHiking(
      userNickname, // userId
      korNow, // 등산 일자
      location.split(' / ')[0], // 산 이름
      totalTime, // 총 등산 시간
      restTime, // 총 휴식 시간
      totalDistance, // 총 이동 거리
      averageSpeed, // 평균 속도
      totalAltitude, // 누적 고도
      totalCalories, // 소모 칼로리
      JSON.stringify(locationHistory), // 등산 좌표
      mountainId, // 산 id
      isCertificated, // 완등 인증
    )
      .then(req => {
        console.log(`등산정보 보내기 성공 data: ${req.data}`);
        setTotalTime(0);
        setRestTime(0);
        setTotalDistance(0);
        setTotalAltitude(0);
        setTotalCalories(0);
        setLocation('');
        setMountainId(0);
        setState(MapState.IDLE);
      })
      .catch(err => console.log(`등산정보 보내기 실패: ${err.response.data}`));

    setModalState(ModalState.NULL);
    navigation.navigate(MapScreen.RESULT);
  };

  const getMountains = () => {
    const mountains = mountain_data.filter(
      item =>
        calculateDistance(
          userLocation[0],
          userLocation[1],
          item.latitude,
          item.longitude,
        ) < 5000,
    );

    if (!mountains) console.log(`현재위치: ${userLocation}이므로 산 못 불러옴`);

    return mountains;
  };

  switch (modalState) {
    case ModalState.SELECT:
      // 근처 산 리스트 불러오기
      const curMountains = getMountains();

      return (
        <GreenBoxModal head={'다음 산을 등산하시겠습니까?'}>
          {curMountains.map((item, index) => (
            <GreenBoxOption
              key={index}
              onPress={() => {
                setState(MapState.READY);
                setModalState(ModalState.NULL);
                setLocation(`${item.name} / ${item.peak_name}`);
                setMountainId(item.id);
              }}
              mountain={`${item.name} / ${item.peak_name}`}
            />
          ))}
          <SelectFooter>
            {/* <Icons.InformationIcon width="14px" height="14px" /> */}
            <FooterText
              onPress={() => {
                setState(MapState.READY);
                setModalState(ModalState.NULL);
                setLocation('-');
                setMountainId(0);
              }}>
              인증받지않고 산 타기
            </FooterText>
          </SelectFooter>
        </GreenBoxModal>
      );

    case ModalState.COMPLETE:
      const buttonStyle = {borderRadius: 6, width: 112.5, height: 36};

      return (
        <GreenBoxModal
          head={
            '등산을 종료하시겠습니까?' +
            (isCertificated ? '\n' : '\n*완등 미인증 상태입니다')
          }>
          <CompleteFooter>
            <GrayButton
              onPress={() => setModalState(ModalState.NULL)}
              style={buttonStyle}
              weight={7}
              size={15}>
              뒤로가기
            </GrayButton>
            <GreenButton
              onPress={handleClimbComplete}
              style={buttonStyle}
              weight={7}
              size={15}>
              종료
            </GreenButton>
          </CompleteFooter>
        </GreenBoxModal>
      );

    default:
      break;
  }
}

const FooterCommonStyle = css`
  display: flex;
  flex-direction: row;
  align-items: center;
  margin-bottom: 16px;
`;

const SelectFooter = styled.View`
  ${FooterCommonStyle}
  justify-content: flex-end;
  padding-right: 22px;
  gap: 5px;
`;
const FooterText = styled(Text5Medium)`
  color: ${GlobalColor.GrayScale[60]};
  font-size: 12px;
`;

const CompleteFooter = styled.View`
  ${FooterCommonStyle}
  justify-content: center;
  gap: 19px;
`;
