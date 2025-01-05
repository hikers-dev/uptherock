import {useState} from 'react';
import {useSafeAreaInsets} from 'react-native-safe-area-context';
import styled from 'styled-components/native';

import Certification from '../componenets/Navigation/Certification';
import MapButtons from '../componenets/Navigation/MapButtons';
import DimensionToggle from '../componenets/Navigation/DemensionToggle';
import Information from '../componenets/Navigation/Information';
import MapAPI from '../componenets/Navigation/MapAPI';

export default function Navigation() {
  const insets = useSafeAreaInsets();
  const [state, setState] = useState('ready');

  return (
    <Container
      style={{
        paddingBottom: insets.bottom,
      }}>
      <MapAPI />

      <Certification state={state} />

      <AlignBottom>
        <BottomContainer>
          <MapButtons />
          <DimensionToggle />
        </BottomContainer>

        <Information state={state} setState={setState} />
      </AlignBottom>
    </Container>
  );
}

const Container = styled.View`
  display: flex;
  flex: 1;
`;

const AlignBottom = styled.View`
  display: flex;
  flex: 1;
  flex-direction: column;
  justify-content: flex-end;
`;

const BottomContainer = styled.View`
  display: flex;
  flex-direction: row;
  align-items: flex-end;

  bottom: 12px;
`;
