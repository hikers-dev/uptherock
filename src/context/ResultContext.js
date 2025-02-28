import {createContext, useState, useContext} from 'react';

const ResultContext = createContext();

export function ResultProvider({children}) {
  const [scrollAble, setScrollAble] = useState(true);

  return (
    <ResultContext.Provider
      value={{
        scrollAble,
        setScrollAble,
      }}>
      {children}
    </ResultContext.Provider>
  );
}

export function useResultContext() {
  return useContext(ResultContext);
}
