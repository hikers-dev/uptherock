import {useNavigation} from '@react-navigation/native';
import styled, {css} from 'styled-components';

import Icons from '../../assets/svg';
import GlobalColor from '../../GlobalColor';
import {MapScreen} from '../../constants/ScreenNames';
import {Text5Medium} from '../FontText';
import {GrayButton, GreenButton} from '../Buttons';
import {useMapContext} from '../../context/MapContext';
import {MapState, ModalState} from '../../constants/Map';

import GreenBoxModal from './GreenBoxModal';
import GreenBoxOption from './GreenBoxOption';

export default function ModalStateHandler() {
  const navigation = useNavigation();
  const {setState, modalState, setModalState, isCertificated, setLocation} =
    useMapContext();

  switch (modalState) {
    case ModalState.SELECT:
      // 근처 산 리스트 불러오기
      const curMountains = ['관악산'];

      return (
        <GreenBoxModal head={'다음 산을 등산하시겠습니까?'}>
          {curMountains.map((item, index) => (
            <GreenBoxOption
              key={index}
              onPress={() => {
                setState(MapState.READY);
                setModalState(ModalState.NULL);
                setLocation(item);
              }}
              mountain={item}
            />
          ))}
          <SelectFooter>
            <Icons.InformationIcon width="14px" height="14px" />
            <FooterText>오르려는 산이 뜨지 않나요?</FooterText>
          </SelectFooter>
        </GreenBoxModal>
      );

    case ModalState.COMPLETE:
      const buttonStyle = {borderRadius: 6, width: 112.5, height: 36};

      return (
        <GreenBoxModal
          head={
            '등산을 종료하시겠습니까?' +
            (isCertificated ? '\n*완등 미인증 상태입니다' : '\n')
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
              onPress={() => {
                setModalState(ModalState.NULL);
                setState(MapState.IDLE);
                navigation.navigate(MapScreen.RESULT);
              }}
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
  right: 22px;
  gap: 5px;
`;
const FooterText = styled(Text5Medium)`
  color: ${GlobalColor.GrayScale[60]};
  font-size: 12px;
  /* background-color: red; */
`;

const CompleteFooter = styled.View`
  ${FooterCommonStyle}
  justify-content: center;
  gap: 19px;
`;
