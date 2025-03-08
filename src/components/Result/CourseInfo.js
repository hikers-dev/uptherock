import {useState} from 'react';
import styled from 'styled-components/native';
import Mapbox, {
  Camera,
  LineLayer,
  MarkerView,
  ShapeSource,
} from '@rnmapbox/maps';

import {useResultContext} from '../../context/ResultContext';
import GlobalColor from '../../GlobalColor';
import {Text7Bold} from '../FontText';

import ResultItemBox from './ResultItemBox';

export default function CourseInfo() {
  const {setScrollAble, mountainPeakName, geojsonCoordinates} =
    useResultContext();
  const [mapHeight, setMapHeight] = useState(0);
  const [coordinates, setCoordinates] = useState([]);

  const onMapViewLayout = e => {
    setCoordinates(
      JSON.parse(geojsonCoordinates)
        .filter(coord => Array.isArray(coord) && coord.length === 2)
        .map(coord => [coord[1], coord[0]]),
    );

    setMapHeight((e.nativeEvent.layout.width * 18) / 31);
  };

  const getMapSettings = coords => {
    const lats = coords.map(([lng, lat]) => lat);
    const lngs = coords.map(([lng, lat]) => lng);

    const centerLat = (Math.min(...lats) + Math.max(...lats)) / 2;
    const centerLng = (Math.min(...lngs) + Math.max(...lngs)) / 2;

    const latDiff = Math.max(...lats) - Math.min(...lats);
    const lngDiff = Math.max(...lngs) - Math.min(...lngs);

    // 간단한 줌 계산 (경도·위도 차이를 기반으로 설정)
    const zoomLevel = Math.max(
      10 - Math.log2(Math.max(latDiff, lngDiff) * 20),
      5,
    );

    return {centerCoordinate: [centerLng, centerLat], zoomLevel};
  };

  const {centerCoordinate, zoomLevel} = getMapSettings(coordinates);

  return (
    <ResultItemBox title={'코스 정보'} course={mountainPeakName} info={true}>
      <MapView
        onLayout={onMapViewLayout}
        style={{height: mapHeight}}
        onTouchStart={() => setScrollAble(false)}
        onTouchEnd={() => setScrollAble(true)}>
        {coordinates.length < 2 ? (
          <NoCourses>
            <NoCoursesText>등산 코스를 찾을 수 없습니다.</NoCoursesText>
          </NoCourses>
        ) : (
          <Mapbox.MapView
            style={{flex: 1}}
            view
            styleURL="mapbox://styles/adenhikerz/cly772gm800ho01r14nybaii8/draft">
            <Camera
              defaultSettings={{
                pitch: 0,
                centerCoordinate,
                zoomLevel,
              }}
            />
            <ShapeSource
              id="originalRoute"
              shape={{
                type: 'LineString',
                coordinates: coordinates,
              }}>
              <LineLayer
                id="originalLineLayer"
                style={{lineColor: 'green', lineWidth: 3}}
              />
            </ShapeSource>
            <MarkerView coordinate={coordinates[0]} anchor={{x: 0.5, y: 1}}>
              <CustomPin>
                <NumberText>1</NumberText>
                <Tail />
                <Point />
              </CustomPin>
            </MarkerView>
            <MarkerView
              coordinate={coordinates[coordinates.length - 1]}
              anchor={{x: 0.5, y: 1}}>
              <CustomPin>
                <NumberText>2</NumberText>
                <Tail />
                <Point />
              </CustomPin>
            </MarkerView>
          </Mapbox.MapView>
        )}
      </MapView>
    </ResultItemBox>
  );
}

const MapView = styled.View`
  border-radius: 8px;
  overflow: hidden;
  background-color: ${GlobalColor.GrayScale[20]};
`;
const NoCourses = styled.View`
  flex: 1;
  align-items: center;
  justify-content: center;
`;
const NoCoursesText = styled(Text7Bold)`
  color: ${GlobalColor.GrayScale[130]};
`;

const CustomPin = styled.View`
  align-items: center;
`;
const NumberText = styled(Text7Bold)`
  width: 18px;
  height: 18px;
  padding-top: 2px;
  align-items: center;
  justify-content: center;
  border-radius: 99px;
  background-color: ${GlobalColor.GrayScale[130]};

  color: white;
  font-size: 10px;
  text-align: center;
`;
const Tail = styled.View`
  width: 2px;
  height: 2px;
  background-color: ${GlobalColor.GrayScale[130]};
`;
const Point = styled.View`
  width: 6px;
  height: 6px;
  border-radius: 99px;
  background-color: ${GlobalColor.GrayScale[130]};
`;
