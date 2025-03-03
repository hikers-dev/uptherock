import {createContext, useState, useContext, useEffect} from 'react';

import {NICKNAME, BADGE} from '@/constants/StorageKeys';
import {getItemByString} from '@/api/AsyncStorage';
import {getItemByObject} from '../api/AsyncStorage';

const HistoryContext = createContext();

export function HistoryProvider({children}) {
  const [userNickname, setUserNickname] = useState('');
  /** mountain_data 의 id 값이 들어감 */
  const [earnedBadges, setEarnedBadges] = useState([]);

  useEffect(() => {
    const fetchNickname = async () => {
      const result = await getItemByString(NICKNAME);
      setUserNickname(result);
    };
    const fetchBadges = async () => {
      const result = await getItemByObject(BADGE);
      setEarnedBadges(result);
    };

    fetchNickname();
    fetchBadges();
  }, []);

  const getBadgesCount = () => earnedBadges.length;

  return (
    <HistoryContext.Provider
      value={{
        userNickname,
        setUserNickname,
        earnedBadges,
        getBadgesCount,
      }}>
      {children}
    </HistoryContext.Provider>
  );
}

export function useHistoryContext() {
  return useContext(HistoryContext);
}
