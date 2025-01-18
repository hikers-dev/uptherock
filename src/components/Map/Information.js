import styled from 'styled-components/native';

import GlobalColor from '../../GlobalColor';
import {Text5Medium, Text7Bold} from '../FontText';
import {useNavigationContext} from '../../context/NavigationContext';
import Icons from '../../assets/svg';

import Location from './Location';

export default function Information() {
  const {state, setState} = useNavigationContext();

  const buttonStates = {
    ready: {
      text: '시작',
      icon: <Icons.StartIcon />,
      onClick: () => setState('start'),
      type: 'white',
    },
    start: {
      text: '정지',
      icon: <Icons.PauseIcon />,
      onClick: () => setState('paused'),
      type: 'green',
    },
    paused: [
      {
        text: '재개',
        icon: <Icons.StartIcon />,
        onClick: () => setState('start'),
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
    const Button = buttonConfig.type === 'green' ? GreenButton : WhiteButton;
    const TextComponent =
      buttonConfig.type === 'green' ? GreenButtonText : WhiteButtonText;

    return (
      <Button
        key={key}
        show={true}
        isMargin={buttonConfig.text === '재개'}
        onPress={buttonConfig.onClick}>
        {buttonConfig.icon}
        <TextComponent>{buttonConfig.text}</TextComponent>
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

      <InfoContainer style={{display: state !== 'ready' ? 'flex' : 'none'}}>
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
        {state === 'paused'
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

  /* box-shadow */
  /* box-shadow: 0px 0px 12px 0px rgba(0, 0, 0, 0.04); */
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

const CustomButton = styled.Pressable`
  flex: 1;
  height: 48px;
  padding: 0px 8px;
  justify-content: center;
  align-items: center;
  gap: 8px;
  align-self: stretch;
  flex-direction: row;

  border-radius: 8px;

  display: ${props => (props.show ? 'flex' : 'none')};
`;
const WhiteButton = styled(CustomButton)`
  border: 1px solid ${GlobalColor.Main.main};
  background-color: ${GlobalColor.white};
  margin-right: ${props => (props.isMargin ? '29px' : '')};
`;
const GreenButton = styled(CustomButton)`
  border: none;
  background: ${GlobalColor.Main.main};
`;

const ButtonText = styled(Text7Bold)`
  text-align: center;
  font-size: 16px;
`;
const WhiteButtonText = styled(ButtonText)`
  color: ${GlobalColor.Main.main};
`;
const GreenButtonText = styled(ButtonText)`
  color: ${GlobalColor.white};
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
