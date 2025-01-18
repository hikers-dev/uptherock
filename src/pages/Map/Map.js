import {useSafeAreaInsets} from 'react-native-safe-area-context';
import styled from 'styled-components/native';

import {NavigationProvider} from '../../context/NavigationContext';

import Certification from '../../components/Map/Certification';
import MapButtons from '../../components/Map/MapButtons';
import DimensionToggle from '../../components/Map/DemensionToggle';
import Information from '../../components/Map/Information';
import MapAPI from '../../components/Map/MapAPI';
import GreenBoxModal from '../../components/Map/GreenBoxModal';

function Navigation() {
  const insets = useSafeAreaInsets();

  return (
    <Container
      style={{
        paddingBottom: insets.bottom,
      }}>
      <MapAPI />

      <Certification />

      <AlignBottom>
        <BottomContainer>
          <MapButtons />
          <DimensionToggle />
        </BottomContainer>

        <Information />
      </AlignBottom>

      <GreenBoxModal head={'Test'}></GreenBoxModal>
    </Container>
  );
}

export default function Wrapper() {
  return (
    <NavigationProvider>
      <Navigation />
    </NavigationProvider>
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
