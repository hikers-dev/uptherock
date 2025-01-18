import styled, {css} from 'styled-components/native';

import GlobalColor from '../../GlobalColor';
import {Text5Medium, Text7Bold} from '../FontText';
import {useMapContext} from '../../context/MapContext';
import {MapState} from '../../constants/Map';
import Icons from '../../assets/svg';
import GreenBoxModalHandler from './GreenBoxModalHandler';

import Location from './Location';
import {GreenButton, WhiteButton} from '../Buttons';

export default function Information() {
  const {state, setState} = useMapContext();

  const buttonStates = {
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
        onClick: () => {
          /* setState('complete') */
        },
        type: 'green',
      },
    ],
  };

  // value 에 데이터 불러오는 기능 넣기.
  const infoItems = [
    {text: '이동거리', value: '1.3', unit: 'km'},
    {text: '산행속도', value: '3.5', unit: 'km/h'},
    {text: '누적고도', value: '437', unit: 'm'},
    {text: '현재고도', value: '395', unit: 'm'},
  ];

  const renderButton = (buttonConfig, key) => {
    const Button =
      buttonConfig.type === 'green' ? CustomGreenButton : CustomWhiteButton;

    return (
      <Button
        key={key}
        show={true}
        isMargin={buttonConfig.text === '재개'}
        onPress={buttonConfig.onClick}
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

      <TotalTime>
        <DescriptionText>총 시간</DescriptionText>
        {/* 시간 정보 불러오는 기능 넣기. */}
        <TimeText>-</TimeText>
      </TotalTime>

      <InfoContainer
        style={{display: state !== MapState.READY ? 'flex' : 'none'}}>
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

      {/* 시작버튼 눌렀을 떄 다음 산을 등산하시겠습니까? 컴포넌트 뜨기 */}
      {/* 하산 완료 버튼 눌렀을 때 하산을 종료하시겠습니까? 컴포넌트 뜨기*/}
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

const TotalTime = styled.View`
  display: flex;
  padding: 0px 20px;
  flex-direction: column;
  align-items: center;
  gap: 5px;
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
`;

const CustomButton = css`
  flex: 1;
  height: 48px;
  display: ${props => (props.show ? 'flex' : 'none')};
`;
const CustomWhiteButton = styled(WhiteButton)`
  ${CustomButton}
  margin-right: ${props => (props.isMargin ? '29px' : '')};
`;
const CustomGreenButton = styled(GreenButton)`
  ${CustomButton}
  background: ${GlobalColor.Main.main};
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
