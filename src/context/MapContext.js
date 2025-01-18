import {createContext, useState, useContext} from 'react';

const MapContext = createContext();

export function MapProvider({children}) {
  const [state, setState] = useState('ready');

  return (
    <MapContext.Provider value={{state, setState}}>
      {children}
    </MapContext.Provider>
  );
}

export function useMapContext() {
  return useContext(MapContext);
}
