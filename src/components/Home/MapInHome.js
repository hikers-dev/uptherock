import React, {useEffect, useState} from 'react';
import {Dimensions} from 'react-native';
import Mapbox, {
  CircleLayer,
  FillLayer,
  MarkerView,
  ShapeSource,
} from '@rnmapbox/maps';
import styled from 'styled-components/native';

import {geojsonfiles} from '../../assets/datas/GetGeoJsons';
import mountain_data from '@/assets/datas/mountain_data.json';
import GlobalColor from '@/GlobalColor.js';
import {Text4Regular, Text8ExtraBold} from '../FontText';
import {useHomeContext} from '../../context/HomeContext';

Mapbox.setAccessToken(
  'sk.eyJ1IjoieWFob2hlaGUiLCJhIjoiY201YnlnanlvNGZzNTJrcjBkOWptNXRyMiJ9.8B0IXh-_cse8lR-PR0WgqQ',
);

export default function MapInHome({
  height = Dimensions.get('window').height,
  width = Dimensions.get('window').width,
}) {
  const {selectedFilter} = useHomeContext();
  const [selected, setSelected] = useState('');
  const [geoJson, setGeoJson] = useState(JSON);
  const [mountain, setMountain] = useState(JSON);
  const [pointFeatures, setPointFeatures] = useState({});

  const filtering = [
    item => item.difficulty == '가벼운 산행',
    item => item.difficulty == '본격적 산행',
    item => item.difficulty == '고난도 산행',
    item => item.famous_100,
    item => item.character == '다람쥐',
    item => item.character == '제비붓꽃',
    item => item.character == '노루',
    item => item.character == '산개나리',
    item => item.character == '황조롱이',
    item => item.character == '수달',
  ];

  useEffect(
    () =>
      setPointFeatures({
        type: 'FeatureCollection',
        features: mountain_data
          .filter(
            item => selectedFilter == null || filtering[selectedFilter](item),
          )
          .map(item => ({
            type: 'Feature',
            geometry: {
              type: 'Point',
              coordinates: [item.longitude, item.latitude],
            },
            properties: {id: item.id, name: item.name},
          })),
      }),
    [selectedFilter],
  );

  const onPressHandler = event => {
    setSelected('');
  };

  const pointPress = event => {
    const item = event.features[0].properties;
    const name = item.name;
    setSelected(name);
    setGeoJson(geojsonfiles[name]);
    // mountain_data 의 id가 거의 index와 흡사하기때문에 이 방식이 가능했음
    setMountain(mountain_data[item.id - 1]);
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

        {selected ? (
          // 산 선택했을 때
          <>
            <ShapeSource
              id="fillSource"
              shape={geoJson}
              onPress={onPressHandler}>
              <FillLayer
                id="fillLayer"
                style={{fillColor: 'rgba(255, 0, 0, 0.5)'}}
              />
            </ShapeSource>

            <MarkerView
              coordinate={[mountain.longitude, mountain.latitude]}
              anchor={{x: 0.5, y: 1}}>
              <CustomPin>
                <TextContainer>
                  <Name>{mountain.name}</Name>
                  <Altitude>({mountain.altitude_m}m)</Altitude>
                </TextContainer>
                <Tail />
              </CustomPin>
            </MarkerView>
          </>
        ) : (
          // 선택하지 않았을 때
          <ShapeSource
            id="pointSource"
            shape={pointFeatures}
            onPress={pointPress}>
            <CircleLayer
              id="circleLayer"
              style={{
                circleRadius: 4,
                circleColor: 'red',
                circleStrokeColor: 'white',
                circleStrokeWidth: 2,
              }}
            />
          </ShapeSource>
        )}
      </Mapbox.MapView>
    </Container>
  );
}

const Container = styled.View`
  position: absolute;
`;

const CustomPin = styled.View`
  align-items: center;
`;
const TextContainer = styled.View`
  display: flex;
  padding: 6px 8px;
  flex-direction: row;
  align-items: flex-end;

  border-radius: 4px;
  background: ${GlobalColor.white};
`;
const Name = styled(Text8ExtraBold)`
  color: ${GlobalColor.GrayScale[130]};
  font-size: 16px;
  letter-spacing: -0.2px;
`;
const Altitude = styled(Text4Regular)`
  color: ${GlobalColor.GrayScale[130]};
  font-size: 12px;
  letter-spacing: -0.15px;
`;
const Tail = styled.View`
  border-top-width: 6px;
  border-top-color: ${GlobalColor.white};
  border-right-width: 5px;
  border-right-color: transparent;
  border-left-width: 5px;
  border-left-color: transparent;
`;
