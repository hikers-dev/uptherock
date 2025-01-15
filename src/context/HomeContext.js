import {createContext, useState, useContext} from 'react';
import {Image} from 'react-native';

import Icons from '../assets/svg';

const HomeContext = createContext();

export function HomeProvider({children}) {
  const [selectedFilter, setSelectedFilter] = useState(null);

  const filters = [
    filterItemCreator('⛰낮은산'),
    filterItemCreator('🏔중간산'),
    filterItemCreator('🗻높은산'),
    filterItemCreator('🌋엄높산'),
    filterItemCreator(
      '명산100',
      <Image
        source={require('../assets/filters/sanrimchung.png')}
        style={{width: 14, height: 18.667}}
      />,
    ),
    filterItemCreator('4 이상', props => <Icons.StarIcon {...props} />),
    filterItemCreator('대중교통가능'),
    filterItemCreator('겨울 설경', null, {
      text: ['눈 덮인 설산!', '겨울철 등산로'],
      image: require('../assets/advertiseTest/theme-ad-img-winter.png'),
    }),
    filterItemCreator(
      '가을 단풍',
      <Image
        source={require('../assets/filters/maple.png')}
        style={{width: 19, height: 19}}
      />,
    ),
    filterItemCreator('봄 철쭉'),
    filterItemCreator('여름 계곡'),
    filterItemCreator('실시간인기'),
  ];

  return (
    <HomeContext.Provider value={{selectedFilter, setSelectedFilter, filters}}>
      {children}
    </HomeContext.Provider>
  );
}

const filterItemCreator = (text, icon = null, ad = null) => {
  return {text, icon, ad};
};

export function useHomeContext() {
  return useContext(HomeContext);
}
