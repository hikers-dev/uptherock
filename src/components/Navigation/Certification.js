import {useSafeAreaInsets} from 'react-native-safe-area-context';
import styled from 'styled-components/native';

import GlobalColor from '../../GlobalColor';
import {Text5Medium} from '../FontText';
import {useNavigationContext} from '../../context/NavigationContext';
import Icons from '../../assets/svg';

export default function Certification() {
  const {state} = useNavigationContext();
  const insets = useSafeAreaInsets();

  return (
    <Container
      style={{
        top: insets.top + 12,
        display: state !== 'ready' ? 'inline-flex' : 'none',
        backgroundColor: 0 ? GlobalColor.Main.main : GlobalColor.GrayScale[50],
      }}>
      <Icons.CertificationIcon />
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
  left: 16px;

  border-radius: 4px;
`;

const ButtonText = styled(Text5Medium)`
  color: ${GlobalColor.white};
  text-align: center;
  font-size: 13px;
  letter-spacing: -0.162px;
`;
