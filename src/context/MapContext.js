import {createContext, useState, useContext, useRef} from 'react';

import {MapState, ModalState} from '../constants/Map';

const MapContext = createContext();

export function MapProvider({children}) {
  const [state, setState] = useState(MapState.IDLE);
  const [modalState, setModalState] = useState(ModalState.NULL);

  const [isCertificated, setIsCertificated] = useState(false);
  const [location, setLocation] = useState('');
  const [userLocation, setUserLocation] = useState([]);
  const cameraRef = useRef(null);
  const [totalDistance, setTotalDistance] = useState(0);
  const [totalAltitude, setTotalAltitude] = useState(0);
  const [currentAltitude, setCurrentAltitude] = useState(0);
  const [averageSpeed, setAverageSpeed] = useState(0);
  const [totalCalories, setTotalCalories] = useState(0);
  const [isUserInteraction, setIsUserInteraction] = useState(false);
  const [totalTime, setTotalTime] = useState(0);
  const [restTime, setRestTime] = useState(0);
  const [matchedLocationHistory, setMatchedLocationHistory] = useState([]);
  const [locationHistory, setLocationHistory] = useState([]);
  const [mountainId, setMountainId] = useState(null);
  const [isUserFollowing, setIsUserFollowing] = useState(true);
  const [mapType, setMapType] = useState(false);
  return (
    <MapContext.Provider
      value={{
        state,
        setState,
        modalState,
        setModalState,
        isCertificated,
        setIsCertificated,
        location,
        setLocation,
        userLocation,
        setUserLocation,
        cameraRef,
        totalDistance,
        setTotalDistance,
        totalTime,
        setTotalTime,
        totalAltitude,
        setTotalAltitude,
        averageSpeed,
        setAverageSpeed,
        totalCalories,
        setTotalCalories,
        currentAltitude,
        setCurrentAltitude,
        isUserInteraction,
        setIsUserInteraction,
        restTime,
        setRestTime,
        matchedLocationHistory,
        setMatchedLocationHistory,
        locationHistory,
        setLocationHistory,
        mountainId,
        setMountainId,
        isUserFollowing,
        setIsUserFollowing,
        mapType,
        setMapType,
      }}>
      {children}
    </MapContext.Provider>
  );
}

export function useMapContext() {
  return useContext(MapContext);
}
