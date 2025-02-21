import {createContext, useState, useContext} from 'react';
import {Image} from 'react-native';

import Icons from '../assets/svg';

const HomeContext = createContext();

export function HomeProvider({children}) {
  // selectedFilter: 각 필터들의 인덱스 값이 들어감 | null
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
  filterItemCreator('가벼운산행', null, {
    text: ['부담없이 즐기자', '1시간 내로 가벼운 산행'],
    image: require('@/assets/theme-box-images/gabyeop.jpg'),
  }),
  filterItemCreator('본격적산행', null, {
    text: ['오늘의 한걸음이 내일의 정상이다', '도심에 벗어나 본격적 산행'],
    image: require('@/assets/theme-box-images/bongyeok.png'),
  }),
  filterItemCreator('고난도산행', null, {
    text: ['암릉구간 출현! 초심자 주의!', '도전하자 고난도 산행'],
    image: require('@/assets/theme-box-images/gonan.png'),
  }),
  filterItemCreator(
    '명산100',
    <Image
      source={require('../assets/filters/sanrimchung.png')}
      style={{width: 14, height: 18.667}}
    />,
    {
      text: ['죽기전에 무조건 가봐야 할', '산림청 명산 100'],
      image: require('@/assets/theme-box-images/myeongsan100.png'),
    },
  ),
  // filterItemCreator('겨울 설경', null, {
  //   text: ['눈 덮인 설산!', '겨울철 등산로'],
  //   image: require('../assets/test_images/theme-ad-img-winter.png'),
  // }),
  filterItemCreator('다람쥐 출현', props => <Icons.StarIcon {...props} />, {
    text: ['오르락월드', 'No.1 다람쥐 서식지'],
    image: require('@/assets/theme-box-images/seosikjee.jpg'),
  }),
  filterItemCreator('제비붓꽃 출현', props => <Icons.StarIcon {...props} />, {
    text: ['오르락월드', 'No.2 제비붓꽃 서식지'],
    image: require('@/assets/theme-box-images/seosikjee.jpg'),
  }),
  filterItemCreator('노루 출현', props => <Icons.StarIcon {...props} />, {
    text: ['오르락월드', 'No.3 노루 서식지'],
    image: require('@/assets/theme-box-images/seosikjee.jpg'),
  }),
  filterItemCreator('산개나리 출현', props => <Icons.StarIcon {...props} />, {
    text: ['오르락월드', 'No.4 산개나리 서식지'],
    image: require('@/assets/theme-box-images/seosikjee.jpg'),
  }),
  filterItemCreator('황조롱이 출현', props => <Icons.StarIcon {...props} />, {
    text: ['오르락월드', 'No.5 황조롱이 서식지'],
    image: require('@/assets/theme-box-images/seosikjee.jpg'),
  }),
  filterItemCreator('수달 출현', props => <Icons.StarIcon {...props} />, {
    text: ['오르락월드', 'No.6 수달 서식지'],
    image: require('@/assets/theme-box-images/seosikjee.jpg'),
  }),
];

export function useHomeContext() {
  return useContext(HomeContext);
}
