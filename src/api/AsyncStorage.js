import AsyncStorage from '@react-native-async-storage/async-storage';

import {BADGE} from '../constants/StorageKeys';

/**
 *
 * * Get Usage
 * const searchData = await getItemByObject(key);
 *
 * Using with Async Function Like This
 * useEffect(() => {
 *    const fetchSomething = async () => {
 *      const result = await getItemByString("{storageKey}");
 *      setValue(result);
 *    };
 *    fetchSomething();
 *  }, []);
 *
 * // Object is Json
 *
 * * Set Usage
 * await setItemByObject(key, [value, ...searchData]);
 *
 * * Value Should be String
 * await setItemByObject(key, true); <= NO
 * await setItemByObject(key, "true"); <= OK
 *
 */

export const setItemByString = async (key, value) => {
  try {
    await AsyncStorage.setItem(key, value);
  } catch (e) {
    console.error(e);
  }
};

export const setItemByObject = async (key, value) => {
  try {
    await AsyncStorage.setItem(key, JSON.stringify(value));
  } catch (e) {
    console.error(e);
  }
};

export const getItemByString = async key => {
  try {
    const value = await AsyncStorage.getItem(key);
    return value ? value : '';
  } catch (e) {
    console.error(e);
    return '';
  }
};

export const getItemByObject = async key => {
  try {
    const value = await AsyncStorage.getItem(key);
    return value ? JSON.parse(value) : [];
  } catch (e) {
    console.error(e);
    return [];
  }
};

export const removeItem = async key => {
  try {
    await AsyncStorage.removeItem(key);
  } catch (e) {
    console.error(e);
  }
};

export const clear = async () => {
  try {
    await AsyncStorage.clear();
  } catch (e) {
    console.error(e);
  }
};

export const handleRecentSearch = async (key, value) => {
  // 검색 데이터 가져오기
  const searchData = await getItemByObject(key);

  // 중복 검색어 제거
  if (searchData.includes(value)) {
    searchData.splice(searchData.indexOf(value), 1);
  }

  // TODO: 최대 갯수 넘으면 최근 검색어 목록에서 가장 오래된 검색어 삭제

  // 스토리지 저장
  await setItemByObject(key, [value, ...searchData]);
};

export const handleAddBadge = async value => {
  const badges = await getItemByObject(BADGE);
  const badgeIdList = badges.map(badge => badge.id);

  // 이미 보유중인 뱃지면 저장 안 함
  if (badgeIdList.includes(value.id)) return;

  await setItemByObject(BADGE, [...badges, value]);
};
