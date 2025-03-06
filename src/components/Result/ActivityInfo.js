import styled from 'styled-components/native';

import {useResultContext} from '../../context/ResultContext';
import {secToHHMM} from '../../utils/timeUtils';
import GlobalColor from '../../GlobalColor';
import {Text5Medium, Text7Bold} from '../FontText';

import ResultItemBox from './ResultItemBox';

export default function ActivityInfo() {
  const {
    distance,
    speed,
    caloriesBurned,
    totalTime,
    restTime,
    accumulatedAltitude,
  } = useResultContext();

  const DATAS = [
    [
      {value: (distance / 1000).toFixed(2), text: '이동거리(km)'},
      {value: speed.toFixed(2), text: '평균 속도(km/h)'},
      {value: caloriesBurned, text: '소모 칼로리(Kcal)'},
    ],
    [
      {value: secToHHMM(totalTime), text: '총 시간'},
      {value: secToHHMM(restTime), text: '휴식시간'},
      {value: accumulatedAltitude.toFixed(2), text: '누적고도(m)'},
    ],
  ];

  return (
    <ResultItemBox title={'활동 정보'} info={true}>
      <Column>
        {DATAS.map((items, i) => (
          <Row key={i}>
            {items.map((item, j) => (
              <Value key={j}>
                <ValueText>{item.value}</ValueText>
                <DescriptionText>{item.text}</DescriptionText>
              </Value>
            ))}
          </Row>
        ))}
      </Column>
    </ResultItemBox>
  );
}

const Column = styled.View`
  display: flex;
  gap: 16px;
`;
const Row = styled.View`
  display: flex;
  flex-direction: row;
  align-items: center;
  justify-content: space-between;
`;
const Value = styled.View`
  display: flex;
  align-items: center;
  flex-basis: 33%;
`;
const ValueText = styled(Text7Bold)`
  color: ${GlobalColor.GrayScale[130]};
  font-size: 15px;
  letter-spacing: -0.187px;
`;
const DescriptionText = styled(Text5Medium)`
  color: ${GlobalColor.GrayScale[70]};
  font-size: 12px;
  letter-spacing: -0.15px;
`;
