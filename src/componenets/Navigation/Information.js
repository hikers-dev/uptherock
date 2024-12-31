import styled from 'styled-components/native';

import Location from './Location';

import {Text5Medium, Text7Bold} from '../FontText';
import GlobalColor from '../../GlobalColor';
import {StartIcon, PauseIcon} from '../../assets/svg/Navigation';

export default function Information({state, setState}) {
  const buttonFeature = {
    display: ['ready', 'start', 'paused', 'paused'],
    onClick: ['Start', 'Pause', 'Continue', 'Complete'],
    icon: [<StartIcon />, <PauseIcon />, <StartIcon />],
    text: ['시작', '정지', '재개', '하산 완료'],
  };

  const infoFeature = {
    text: ['이동거리', '산행속도', '누적고도', '현재고도'],
    unit: ['km', 'km/h', 'm', 'm'],
    value: ['1.3', '3.5', '437', '395'], // 등산로 데이터 불러와야 함
  };

  const onStateChange = button => {
    switch (button) {
      case 'Start':
        setState('start');
        break;
      case 'Pause':
        setState('paused');
        break;
      case 'Continue':
        setState('start');
        break;
      case 'Complete':
        // setState("complete");
        break;

      default:
        break;
    }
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
        style={{
          display: state !== 'ready' ? 'flex' : 'none',
        }}>
        {[...Array(4)].map((_, index) => (
          <TextContainer key={index}>
            <DescriptionText>{infoFeature.text[index]}</DescriptionText>
            <ValueText>
              {infoFeature.value[index]}
              {infoFeature.unit[index]}
            </ValueText>
          </TextContainer>
        ))}
      </InfoContainer>

      {/* 시작버튼 눌렀을 떄 다음 산을 등산하시겠습니까? 컴포넌트 뜨기 */}
      {/* 하산 완료 버튼 눌렀을 때 하산을 종료하시겠습니까? 컴포넌트 뜨기*/}
      <ButtonsContainer>
        {[...Array(4)].map((_, index) =>
          index % 2 ? (
            <GreenButton
              key={index}
              show={state === buttonFeature.display[index]}
              onPress={() => onStateChange(buttonFeature.onClick[index])}>
              {index < 3 ? buttonFeature.icon[index] : ''}
              <GreenButtonText>{buttonFeature.text[index]}</GreenButtonText>
            </GreenButton>
          ) : (
            <WhiteButton
              key={index}
              show={state === buttonFeature.display[index]}
              isMargin={index === 2}
              onPress={() => onStateChange(buttonFeature.onClick[index])}>
              {index < 3 ? buttonFeature.icon[index] : ''}
              <WhiteButtonText>{buttonFeature.text[index]}</WhiteButtonText>
            </WhiteButton>
          ),
        )}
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
