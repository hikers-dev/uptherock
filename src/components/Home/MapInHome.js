import {useEffect, useState} from 'react';
import {useNavigation} from '@react-navigation/native';
import {Dimensions} from 'react-native';
import Mapbox, {
  CircleLayer,
  FillLayer,
  MarkerView,
  ShapeSource,
} from '@rnmapbox/maps';
import styled from 'styled-components/native';

import mountain_data from '@/assets/datas/mountain_data';
import {HomeScreen} from '../../constants/ScreenNames';
import {useHomeContext} from '../../context/HomeContext';
import GlobalColor from '@/GlobalColor.js';
import {Text4Regular, Text8ExtraBold} from '../FontText';

Mapbox.setAccessToken(
  'pk.eyJ1IjoiYWRlbmhpa2VyeiIsImEiOiJjbHk2d3JwajMwYTF3MmxwdTl5Mmw5OHloIn0.HvugEZDY5j1Qag2l3dxf5g',
);

export default function MapInHome({
  height = Dimensions.get('window').height,
  width = Dimensions.get('window').width,
  cameraRef,
  setUserLocation,
}) {
  const navigation = useNavigation();
  /** 홈 필터링 */
  const {selectedFilter} = useHomeContext();
  /** 핀을 터치했는가 */
  const [selected, setSelected] = useState('');
  /** 산 전체 범위 geojson */
  const [geoJson, setGeoJson] = useState(JSON);
  /** mountain_data.json 의 개별 데이터가 저장됨 */
  const [mountain, setMountain] = useState(JSON);
  /** 핀들의 위치를 결정하는 shape 변수 */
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
          .slice(1)
          .filter(
            item => selectedFilter == null || filtering[selectedFilter](item),
          )
          .map(item => ({
            type: 'Feature',
            geometry: {
              type: 'Point',
              coordinates: [item.longitude, item.latitude],
            },
            properties: {id: item.id, name: item.name, geojson: item.polygon},
          })),
      }),
    [selectedFilter],
  );

  const handleMapPress = event => {
    if (selected) setSelected('');
  };

  const handleShapePress = event => {
    navigation.navigate(HomeScreen.MOUNTAIN, {mountainId: mountain.id});
  };

  const handlePointPress = event => {
    const item = event.features[0].properties;
    const name = item.name;
    setSelected(name);
    setGeoJson(item.geojson);
    // mountain_data 의 id가 거의 index와 흡사하기때문에 이 방식이 가능했음
    setMountain(mountain_data[item.id]);
  };

  return (
    <Container style={{height: height, width: width}}>
      {/* // <Container> */}
      <Mapbox.MapView
        style={{flex: 1}}
        view
        styleURL="mapbox://styles/adenhikerz/cly772gm800ho01r14nybaii8/draft"
        onPress={handleMapPress}>
        <Mapbox.Camera
          ref={cameraRef}
          defaultSettings={{
            // [경도:lon, 위도:lat]
            /* 전체 대한민국
            centerCoordinate: [127.8, 35.5],
            zoomLevel: 6,
            */
            // 서울 뷰
            centerCoordinate: [127, 37.4],
            zoomLevel: 9,
            pitch: 0,
            heading: 0,
          }}
        />
        <Mapbox.UserLocation
          visible={true}
          onUpdate={location => {
            setUserLocation([
              location.coords.longitude,
              location.coords.latitude - 0.06,
            ]);
          }}
        />

        {selected ? (
          // 산 선택했을 때
          <>
            <ShapeSource
              id="fillSource"
              shape={geoJson}
              onPress={handleShapePress}>
              <FillLayer
                id="fillLayer"
                style={{fillColor: 'rgba(255, 0, 0, 0.5)'}}
              />
            </ShapeSource>

            <MarkerView
              coordinate={[mountain.longitude, mountain.latitude]}
              anchor={{x: 0.5, y: 1}}>
              <CustomPin onPress={handleShapePress}>
                <TextContainer>
                  <Name>{mountain.name}</Name>
                  <Altitude>({mountain.altitude_m}m)</Altitude>
                </TextContainer>
                <Tail />
              </CustomPin>
            </MarkerView>

            <Mapbox.Camera
              /**
               * 맵의 크기가 화면 보여지는 영역보다 큰 핸드폰 스크린 크기로 설정되어서
               * centerCoordinate해도 중간이 중간이 아님
               * -0.07을 해서 대충 맞췄지만 좋은 방법은 아님
               */
              centerCoordinate={[mountain.longitude, mountain.latitude - 0.07]}
              //  TODO: 산의 크기에 맞춰 조절할 수 있는 방법 찾기
              //  TODO:
              //   현재 줌 레벨이 산의 크기에 맞춰 조절된 줌 레벨보다 크다면
              //   그대로 두기.. zoomLevel을 변수화 시키면 구현 가능할 듯
              zoomLevel={10}
            />
          </>
        ) : (
          // 선택하지 않았을 때
          <ShapeSource
            id="pointSource"
            shape={pointFeatures}
            onPress={handlePointPress}>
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

const CustomPin = styled.Pressable`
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
