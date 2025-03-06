import styled from 'styled-components/native';
import Icons from '../../assets/svg';
import GlobalColor from '../../GlobalColor';
import {Text5Medium, Text7Bold} from '../FontText';
import {useMapContext} from '../../context/MapContext';
import {MapState, ModalState} from '../../constants/Map';
import {GreenButton, WhiteButton} from '../Buttons';
import {formatTime} from '../../utils/timeUtils';

import Location from './Location';

export default function Information() {
  const {
    state,
    setState,
    setModalState,
    totalTime,
    restTime,
    userLocation,
    currentAltitude,
    locationHistory,
    totalDistance,
    totalAltitude,
    averageSpeed,
  } = useMapContext();

  const buttonStates = {
    [MapState.IDLE]: {
      text: '시작',
      icon: <Icons.StartIcon />,
      onClick: () => setModalState(ModalState.SELECT),
      type: 'white',
    },
    [MapState.READY]: {
      text: '시작',
      icon: <Icons.StartIcon />,
      onClick: () => setState(MapState.START),
      type: 'white',
    },
    [MapState.START]: {
      text: '정지',
      icon: <Icons.PauseIcon />,
      onClick: () => setState(MapState.PAUSED),
      type: 'green',
    },
    [MapState.PAUSED]: [
      {
        text: '재개',
        icon: <Icons.StartIcon />,
        onClick: () => setState(MapState.START),
        type: 'white',
      },
      {
        text: '하산 완료',
        icon: null,
        onClick: () => setModalState(ModalState.COMPLETE),
        type: 'green',
      },
    ],
  };

  // value 에 데이터 불러오는 기능 넣기.
  const infoItems = [
    {
      text: '이동 거리',
      value: ((totalDistance || 0) / 1000).toFixed(2),
      unit: 'km',
    },
    {text: '평균 속도', value: (averageSpeed || 0).toFixed(2), unit: 'km/h'},
    {text: '누적 고도', value: (totalAltitude || 0).toFixed(2), unit: 'm'},
    {
      text: '현재 고도',
      value: (currentAltitude || 0).toFixed(2),
      unit: 'm',
    },
  ];
  const renderButton = (buttonConfig, key) => {
    const Button = buttonConfig.type === 'green' ? GreenButton : WhiteButton;
    const buttonStyle = {
      flex: 1,
      height: 48,
    };

    return (
      <Button
        key={key}
        onPress={buttonConfig.onClick}
        style={buttonStyle}
        icon={buttonConfig.icon}
        weight={7}
        size={16}>
        {buttonConfig.text}
      </Button>
    );
  };

  return (
    <Container>
      <Location state={state} />

      <TimeContainer>
        <TotalTime>
          <DescriptionText>등산 시간</DescriptionText>
          <TimeText>{formatTime(totalTime)}</TimeText>
        </TotalTime>
        {state !== MapState.IDLE && (
          <RestTime>
            <RestTimeText>휴식 시간</RestTimeText>
            <RestTimeValue>{formatTime(restTime)}</RestTimeValue>
          </RestTime>
        )}
      </TimeContainer>

      <InfoContainer
        style={{display: state !== MapState.IDLE ? 'flex' : 'none'}}>
        {infoItems.map((item, index) => (
          <TextContainer key={index}>
            <DescriptionText>{item.text}</DescriptionText>
            <ValueText>
              {item.value}
              {item.unit}
            </ValueText>
          </TextContainer>
        ))}
      </InfoContainer>

      <ButtonsContainer>
        {state === MapState.PAUSED
          ? buttonStates.paused.map((btn, i) => renderButton(btn, i))
          : renderButton(buttonStates[state], 0)}
      </ButtonsContainer>
    </Container>
  );
}

const Container = styled.View`
  display: flex;
  padding: 16px;
  box-sizing: border-box;
  flex-direction: column;
  align-items: center;
  gap: 16px;

  bottom: 0;

  border-radius: 20px 20px 0px 0px;
  background: ${GlobalColor.white};
`;

const TimeContainer = styled.View`
  width: 100%;
  flex-direction: row;
  align-items: flex-end;
  justify-content: center;
`;

const TotalTime = styled.View`
  display: flex;
  padding: 0px 20px;
  flex-direction: column;
  align-items: center;
  gap: 5px;
`;

const RestTime = styled.View`
  position: absolute;
  right: 39px;
  bottom: 4px; // 숫자 아래쪽으로 맞춤정렬
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 4px;
`;
const RestTimeText = styled(Text5Medium)`
  color: ${GlobalColor.GrayScale[50]};
  font-size: 9px;
  letter-spacing: -0.112px;
`;
const RestTimeValue = styled(Text7Bold)`
  color: ${GlobalColor.GrayScale[100]};
  font-size: 13px;
  letter-spacing: -0.162px;
`;

const InfoContainer = styled.View`
  display: flex;
  height: 48px;
  padding: 0px 10px;
  box-sizing: border-box;
  align-items: center;
  justify-content: space-between;
  align-self: stretch;
  flex-direction: row;
`;

const TextContainer = styled.View`
  display: flex;
  flex-direction: column;
  align-items: center;
  flex: 1 0 0;
`;

const ButtonsContainer = styled.View`
  display: flex;
  justify-content: space-between;
  flex-direction: row;
  gap: 29px;
`;

const DescriptionText = styled(Text5Medium)`
  color: ${GlobalColor.GrayScale[70]};
  text-align: center;
  font-size: 13px;
  letter-spacing: -0.162px;
`;

const TimeText = styled(Text7Bold)`
  color: ${GlobalColor.GrayScale[130]};
  text-align: center;
  font-size: 26px;
  letter-spacing: -0.325px;
`;

const ValueText = styled(Text7Bold)`
  color: ${GlobalColor.GrayScale[130]};
  text-align: center;
  font-size: 16px;
  letter-spacing: -0.2px;
`;
