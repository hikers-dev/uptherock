import {useRef, useState} from 'react';
import {useNavigation} from '@react-navigation/native';
import styled from 'styled-components/native';

import {HomeScreen} from '../../constants/ScreenNames';

import SearchBox from '../Search/SearchBox';
import Filters from './Filters';
import MapInHome from './MapInHome';
import Icons from '../../assets/svg';
import GlobalColor from '../../GlobalColor';

export default function MapButtonsContainer() {
  const navigation = useNavigation();
  const camera = useRef(null);
  const [userLocation, setUserLocation] = useState(null);

  return (
    <Container>
      <MapInHome cameraRef={camera} setUserLocation={setUserLocation} />

      <SearchButton
        onPress={() => {
          navigation.navigate(HomeScreen.SEARCH);
        }}>
        <SearchBox justbutton={true} />
      </SearchButton>

      <Filters />

      <CurLocationButton
        onPress={() => {
          camera.current?.setCamera({
            centerCoordinate: userLocation,
            zoomLevel: 10,
            animationDuration: 2000,
          });
        }}>
        <Icons.LocationIcon />
      </CurLocationButton>
    </Container>
  );
}

const Container = styled.View`
  padding: 0 16px;
  padding-top: 12px;
  /* align-items: center; */
`;

const SearchButton = styled.Pressable`
  width: 100%;
  height: 46px;
`;

const CurLocationButton = styled.Pressable`
  margin: 9px;
  width: 32px;
  height: 32px;
  align-items: center;
  justify-content: center;

  background-color: white;
  border-radius: 8px;
  border-width: 1px;
  border-color: ${GlobalColor.GrayScale[40]};
`;
