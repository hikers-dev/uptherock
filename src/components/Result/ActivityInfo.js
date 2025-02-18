import styled from 'styled-components/native';

import GlobalColor from '../../GlobalColor';
import {Text5Medium, Text7Bold} from '../FontText';

import ResultItemBox from './ResultItemBox';
import {useMapContext} from '../../context/MapContext';

export default function ActivityInfo() {
  // 구조 생각해보기
  const {
    totalDistance,
    averageSpeed,
    totalCalories,
    totalTime,
    restTime,
    totalAltitude,
  } = useMapContext();
  const DATAS = [
    [
      {value: totalDistance, text: '이동거리(km)'},
      {value: averageSpeed, text: '평균 속도(km/h)'},
      {value: totalCalories, text: '소모 칼로리(Kcal)'},
    ],
    [
      {value: totalTime, text: '총 시간'},
      {value: restTime, text: '휴식시간'},
      {value: totalAltitude, text: '누적고도(m)'},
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
