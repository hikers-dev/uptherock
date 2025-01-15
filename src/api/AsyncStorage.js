import AsyncStorage from '@react-native-async-storage/async-storage';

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
