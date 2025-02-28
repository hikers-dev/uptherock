import {createContext, useState, useContext, useEffect} from 'react';

import {NICKNAME} from '@/constants/StorageKeys';
import {getItemByString} from '@/api/AsyncStorage';

const HistoryContext = createContext();

export function HistoryProvider({children}) {
  const [userNickname, setUserNickname] = useState('');

  useEffect(() => {
    const fetchNickname = async () => {
      const result = await getItemByString(NICKNAME);
      setUserNickname(result);
    };
    fetchNickname();
  }, []);

  return (
    <HistoryContext.Provider
      value={{
        userNickname,
        setUserNickname,
      }}>
      {children}
    </HistoryContext.Provider>
  );
}

export function useHistoryContext() {
  return useContext(HistoryContext);
}
