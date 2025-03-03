import {createContext, useState, useContext} from 'react';

import {MapState, ModalState} from '../constants/Map';

const MapContext = createContext();

export function MapProvider({children}) {
  const [state, setState] = useState(MapState.IDLE);
  const [modalState, setModalState] = useState(ModalState.NULL);

  const [isCertificated, setIsCertificated] = useState(false);
  const [location, setLocation] = useState('');
  const [userLocation, setUserLocation] = useState([127.0276, 37.4979]);
  const [cameraRef, setCameraRef] = useState(null);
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
        setCameraRef,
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
      }}>
      {children}
    </MapContext.Provider>
  );
}

export function useMapContext() {
  return useContext(MapContext);
}
