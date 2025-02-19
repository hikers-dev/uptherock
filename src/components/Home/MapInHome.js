import React, {useEffect, useState} from 'react';
import {Dimensions} from 'react-native';
import Mapbox, {
  Camera,
  CircleLayer,
  CircleLayerStyle,
  FillLayer,
  MapView,
  ShapeSource,
} from '@rnmapbox/maps';
import styled from 'styled-components/native';

import testJson from '../../assets/datas/geojsons/개운산.json';
import mountain_data from '../../assets/datas/mountain_data.json';

Mapbox.setAccessToken(
  'sk.eyJ1IjoieWFob2hlaGUiLCJhIjoiY201YnlnanlvNGZzNTJrcjBkOWptNXRyMiJ9.8B0IXh-_cse8lR-PR0WgqQ',
);

export default function MapInHome({
  height = Dimensions.get('window').height,
  width = Dimensions.get('window').width,
}) {
  const pointFeatures = {
    type: 'FeatureCollection',
    features: mountain_data.map(item => ({
      type: 'Feature',
      geometry: {
        type: 'Point',
        coordinates: [item.longitude, item.latitude],
      },
      properties: {name: item.name},
    })),
  };

  const onPressHandler = event => {
    console.log(event.features[0].properties.name);
  };

  return (
    <Container style={{height: height, width: width}}>
      <Mapbox.MapView style={{flex: 1}} view>
        <Mapbox.Camera
          defaultSettings={{
            centerCoordinate: [127.8, 35.5], // [경도:lon, 위도:lat]
            zoomLevel: 6,
            pitch: 0,
            heading: 0,
          }}
        />
        <ShapeSource
          id="pointSource"
          // shape={pointFeatures}
          shape={testJson}
          onPress={onPressHandler}>
          <CircleLayer
            id="circleLayer"
            style={{
              circleRadius: 4,
              circleColor: 'red',
            }}
          />
          <FillLayer
            id="fillLayer"
            style={{fillColor: 'rgba(255, 0, 0, 0.5)'}}
          />
        </ShapeSource>
      </Mapbox.MapView>
    </Container>
  );
}

const Container = styled.View`
  position: absolute;
`;
