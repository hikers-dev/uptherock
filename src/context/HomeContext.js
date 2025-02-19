import {createContext, useState, useContext} from 'react';
import {Image} from 'react-native';

import Icons from '../assets/svg';

const HomeContext = createContext();

export function HomeProvider({children}) {
  const [selectedFilter, setSelectedFilter] = useState(null);

  const filters = createFilters();

  return (
    <HomeContext.Provider value={{selectedFilter, setSelectedFilter, filters}}>
      {children}
    </HomeContext.Provider>
  );
}

const filterItemCreator = (text, icon = null, ad = null) => {
  return {text, icon, ad};
};

const createFilters = () => [
  filterItemCreator('가벼운산행'),
  filterItemCreator('본격적산행'),
  filterItemCreator('고난도산행'),
  filterItemCreator(
    '명산100',
    <Image
      source={require('../assets/filters/sanrimchung.png')}
      style={{width: 14, height: 18.667}}
    />,
  ),
  filterItemCreator('다람쥐 출현', props => <Icons.StarIcon {...props} />),
  filterItemCreator('제비붓꽃 출현', props => <Icons.StarIcon {...props} />),
  filterItemCreator('노루 출현', props => <Icons.StarIcon {...props} />),
  filterItemCreator('산개나리 출현', props => <Icons.StarIcon {...props} />),
  filterItemCreator('황조롱이 출현', props => <Icons.StarIcon {...props} />),
  filterItemCreator('수달 출현', props => <Icons.StarIcon {...props} />),
];

export function useHomeContext() {
  return useContext(HomeContext);
}
