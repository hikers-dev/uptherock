import {useSafeAreaInsets} from 'react-native-safe-area-context';
import {useEffect} from 'react';
import styled from 'styled-components/native';

import mountain_data from '../../assets/datas/mountain_data';
import {calculateDistance} from '../../utils/hikingUtils';
import {useMapContext} from '../../context/MapContext';
import {MapState} from '../../constants/Map';
import GlobalColor from '../../GlobalColor';
import {Text5Medium} from '../FontText';
import Icons from '../../assets/svg';

export default function Certification() {
  const {state, userLocation, mountainId, isCertificated, setIsCertificated} =
    useMapContext();
  const insets = useSafeAreaInsets();

  useEffect(() => {
    if (!isCertificated && mountainId)
      setIsCertificated(
        calculateDistance(
          userLocation[0],
          userLocation[1],
          mountain_data[mountainId].latitude,
          mountain_data[mountainId].longitude,
        ) < 100,
      );
  }, [userLocation]);

  return (
    <Container
      style={{
        top: insets.top + 12,
        display: state !== MapState.READY ? 'inline-flex' : 'none',
        backgroundColor: isCertificated
          ? GlobalColor.Main.main
          : GlobalColor.GrayScale[50],
      }}>
      <Icons.CertificationIcon />
      <ButtonText>
        {isCertificated ? '완등인증 완료!' : '완등 미인증'}
      </ButtonText>
    </Container>
  );
}

const Container = styled.View`
  position: absolute;

  display: inline-flex;
  padding: 8px 15px 8px 12px;
  justify-content: center;
  align-items: center;
  gap: 6px;
  flex-direction: row;
  left: 16px;

  border-radius: 4px;
`;

const ButtonText = styled(Text5Medium)`
  color: ${GlobalColor.white};
  text-align: center;
  font-size: 13px;
  letter-spacing: -0.162px;
`;
