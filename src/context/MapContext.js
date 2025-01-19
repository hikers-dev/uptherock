import {createContext, useState, useContext} from 'react';

import {MapState, ModalState} from '../constants/Map';

const MapContext = createContext();

export function MapProvider({children}) {
  const [state, setState] = useState(MapState.IDLE);
  const [modalState, setModalState] = useState(ModalState.NULL);

  const [isCertificated, setIsCertificated] = useState(false);
  const [location, setLocation] = useState('');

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
      }}>
      {children}
    </MapContext.Provider>
  );
}

export function useMapContext() {
  return useContext(MapContext);
}
