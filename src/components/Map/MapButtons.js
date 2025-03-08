import styled from 'styled-components/native';

import MapboxGL from '@rnmapbox/maps';
import GlobalColor from '../../GlobalColor';
import {Text5Medium} from '../FontText';
import Icons from '../../assets/svg';
import {useMapContext} from '../../context/MapContext';
import {useEffect, useState} from 'react';

export default function MapButtons() {
  const {userLocation, cameraRef, setIsUserFollowing} = useMapContext();
  const onPhoto = () => console.log('촬영');
  const onWeather = () => console.log('날씨');

  const onLocation = () => {
    setIsUserFollowing(true);
    if (cameraRef.current) {
      cameraRef.current.moveTo([userLocation[1], userLocation[0]]);
    }
    console.log('위치 버튼 클릭');
  };

  return (
    <Container>
      {/* <PhotoButton onPress={onPhoto} android_disableSound={true}>
        <Icons.PhotoIcon />
        <CustomText>촬영</CustomText>
      </PhotoButton>
      <WeatherButton onPress={onWeather} android_disableSound={true}>
        <Icons.WeatherIcon />
        <CustomText>날씨</CustomText>
      </WeatherButton> */}
      <LocationButton onPress={onLocation} android_disableSound={true}>
        <Icons.LocationIcon />
        <CustomText>위치</CustomText>
      </LocationButton>
    </Container>
  );
}

const Container = styled.View`
  position: absolute;
  display: inline-flex;
  flex-direction: column;
  align-items: center;
  left: 12px;

  width: 40px;
  border-radius: 4px;
  border: 1px solid ${GlobalColor.GrayScale[40]};
  background: rgba(255, 255, 255, 0.9);
`;

const CustomButton = styled.Pressable`
  display: flex;
  width: 40px;
  min-height: 40px;
  padding: 8px 0px;
  box-sizing: border-box;
  flex-direction: column;
  justify-content: center;
  align-items: center;
  gap: 4px;

  /* border-bottom: 1px solid ${GlobalColor.GrayScale[40]}; */
  border-bottom-color: ${GlobalColor.GrayScale[40]};
  border-bottom-width: 1px;
`;

const PhotoButton = styled(CustomButton)``;
const WeatherButton = styled(CustomButton)``;
const LocationButton = styled(CustomButton)`
  border-bottom: none;
`;

const CustomText = styled(Text5Medium)`
  color: ${GlobalColor.GrayScale[110]};
  text-align: center;
  font-size: 12px;
  letter-spacing: -0.15px;
`;
