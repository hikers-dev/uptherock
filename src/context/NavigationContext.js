import {createContext, useState, useContext} from 'react';

const NavigationContext = createContext();

export function NavigationProvider({children}) {
  const [state, setState] = useState('ready');

  return (
    <NavigationContext.Provider value={{state, setState}}>
      {children}
    </NavigationContext.Provider>
  );
}

export function useNavigationContext() {
  return useContext(NavigationContext);
}
