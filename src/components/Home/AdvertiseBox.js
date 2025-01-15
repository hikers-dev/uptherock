import {useState} from 'react';
import styled from 'styled-components/native';

import GlobalColor from '../../GlobalColor';
import {Text4Regular, Text7Bold} from '../FontText';
import Swiper from 'react-native-web-swiper';

export default function AdvertiseBox() {
  const advertises = {
    images: [
      <AdImage source={require('../../assets/test_images/advertise-1.png')} />,
      <AdImage source={require('../../assets/test_images/advertise-2.png')} />,
      <AdImage source={require('../../assets/test_images/advertise-3.png')} />,
    ],
    urls: [],
  };

  const [height, setHeight] = useState(0);
  const [curPage, setCurPage] = useState(1);

  const onIndexChanged = index => setCurPage(index + 1);

  const onLayout = e => {
    setHeight(e.nativeEvent.layout.width / 3);
  };

  return (
    <Container onLayout={onLayout} style={{height: height}}>
      <Pages>
        <CurPage>{curPage}</CurPage>
        <PageText>/ {advertises.images.length}</PageText>
      </Pages>

      <Swiper
        loop
        timeout={5}
        controlsEnabled={false}
        onIndexChanged={onIndexChanged}>
        {advertises.images.map((img, index) => (
          <Advertise
            key={index}
            /* advertise.urls[index] 로 연결되는 코드? */
            onPress={() => console.log(`index: ${index}`)}>
            {img}
          </Advertise>
        ))}
      </Swiper>
    </Container>
  );
}

const Container = styled.View`
  /* width: 343px; */
  position: relative;
  width: 100%;
  /* height: ${height}; */
  flex-shrink: 0;
  flex-direction: row;

  border-radius: 8px;
  background-color: ${GlobalColor.GrayScale[50]};
  overflow: hidden;
`;

const Pages = styled.View`
  position: absolute;
  top: 7.93px;
  right: 10px;
  display: inline-flex;
  height: 15.867px;
  padding: 0 8px;
  align-items: flex-start;
  gap: 10px;
  flex-shrink: 0;
  flex-direction: row;
  z-index: 1;

  border-radius: 999px;
  background: rgba(0, 0, 0, 0.4);
`;
const CurPage = styled(Text7Bold)`
  color: ${GlobalColor.white};
  text-align: center;

  font-size: 12px;
  letter-spacing: -0.15px;
`;
const PageText = styled(Text4Regular)`
  color: ${GlobalColor.GrayScale[30]};
  text-align: center;

  font-size: 12px;
  letter-spacing: -0.15px;
`;

const Advertise = styled.Pressable`
  width: 100%;
  height: 100%;
`;
const AdImage = styled.Image`
  width: 100%;
  height: 100%;
`;
