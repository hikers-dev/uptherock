import React from 'react';
import {Dimensions} from 'react-native';
import Mapbox from '@rnmapbox/maps';
import styled from 'styled-components/native';

Mapbox.setAccessToken(
  'sk.eyJ1IjoieWFob2hlaGUiLCJhIjoiY201YnlnanlvNGZzNTJrcjBkOWptNXRyMiJ9.8B0IXh-_cse8lR-PR0WgqQ',
);

export default function MapAPI() {
  return (
    <Container>
      <Mapbox.MapView style={{flex: 1}} />
    </Container>
  );
}

const Container = styled.View`
  position: absolute;
  height: ${Dimensions.get('window').height}px;
  width: ${Dimensions.get('window').width}px;
`;
