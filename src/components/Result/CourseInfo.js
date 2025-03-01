import {useState} from 'react';
import styled from 'styled-components/native';

import {useResultContext} from '../../context/ResultContext';

import ResultItemBox from './ResultItemBox';

export default function CourseInfo() {
  const {setScrollAble, mountainPeakName} = useResultContext();
  const [mapHeight, setMapHeight] = useState(0);

  const mapHeightSetting = e =>
    setMapHeight((e.nativeEvent.layout.width * 18) / 31);

  return (
    <ResultItemBox title={'코스 정보'} course={mountainPeakName} info={true}>
      <MapView
        onLayout={mapHeightSetting}
        style={{height: mapHeight}}
        onTouchStart={() => setScrollAble(false)}
        onTouchEnd={() => setScrollAble(true)}>
        {/* 지도 버튼들 여기에 넣을건데 정말 넣는 게 맞을지 아직 잘 모르겠음 */}

        {/* 맵 API 크기 어떻게 할 지 생각해보기 api 사용하는 곳 전부 */}
        {/* <MapAPI height={mapHeight} /> */}
      </MapView>
    </ResultItemBox>
  );
}

const MapView = styled.View`
  border-radius: 8px;
  overflow: hidden;
`;
