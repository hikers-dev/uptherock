import React from 'react';
import {Dimensions} from 'react-native';
import Mapbox from '@rnmapbox/maps';
import styled from 'styled-components/native';

Mapbox.setAccessToken(
  'sk.eyJ1IjoieWFob2hlaGUiLCJhIjoiY201YnlnanlvNGZzNTJrcjBkOWptNXRyMiJ9.8B0IXh-_cse8lR-PR0WgqQ',
);

export default function MapAPI({
  height = Dimensions.get('window').height,
  width = Dimensions.get('window').width,
}) {
  return (
    <Container style={{height: height, width: width}}>
      <Mapbox.MapView style={{flex: 1}} />
    </Container>
  );
}

const Container = styled.View`
  position: absolute;
`;
