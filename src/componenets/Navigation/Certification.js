import styled from 'styled-components/native';

import GlobalColor from '../../GlobalColor';
import {Text5Medium} from '../FontText';

import {CertificationIcon, PhotoIcon} from '../../assets/svg/Navigation';

export default function Certification({state}) {
  return (
    <Container
      style={{
        display: state !== 'ready' ? 'inline-flex' : 'none',
        backgroundColor: 0 ? GlobalColor.Main.main : GlobalColor.GrayScale[50],
      }}>
      <CertificationIcon />
      <ButtonText>완등 미인증</ButtonText>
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
  top: 12px;
  left: 16px;

  border-radius: 4px;
`;

const ButtonText = styled(Text5Medium)`
  color: ${GlobalColor.white};
  text-align: center;
  font-size: 13px;
  letter-spacing: -0.162px;
`;
