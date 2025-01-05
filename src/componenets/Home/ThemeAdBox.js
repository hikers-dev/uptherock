import styled from 'styled-components/native';
import LinearGradient from 'react-native-linear-gradient';
import {Text5Medium, Text7Bold} from '../FontText';
import GlobalColor from '../../GlobalColor';

// Filter(테마) 마다 다르게 적용할 수 있게 값 가져와야하는데
// 가져오는거 useContext사용하면 될 듯?
// https://react.dev/reference/react/useContext
// 좀 더 쉽고 빠르게하려면 props drilling 하면 되는데 코드가 좀 더러워짐

/* FilterContext.js
import {createContext, useState, useContext} from 'react';

const FilterContext = createContext();

export function FilterProvider({children}) {
  const [selectedFilter, setSelectedFilter] = useState(null);

  return (
    <FilterContext.Provider value={{selectedFilter, setSelectedFilter}}>
      {children}
    </FilterContext.Provider>
  );
}

export function useFilter() {
  return useContext(FilterContext);
}
*/

/* Home.js
export default function Home() {
  return (
    <FilterProvider>
      <HomeContent />
    </FilterProvider>
  );
}

function HomeContent() {
  const insets = useSafeAreaInsets();
  
  return (
    <Container style={{...}}>
      <HeaderContainer />
      <MapButtonsContainer />
      <AlignBottom>
        <ThemeAdBox />
      </AlignBottom>
    </Container>
  );
}
*/

/* Filters.js
export default function Filters() {
  const {selectedFilter, setSelectedFilter} = useFilter();
  // ... 나머지 코드
}
*/

/* ThemeAdBox.js
export default function ThemeAdBox() {
  const {selectedFilter} = useFilter();
  
  // selectedFilter 값에 따른 처리
  return (
    <Container>
      // ...
      </Container>
    );
  }
*/

export default function ThemeAdBox() {
  return (
    <Container>
      <CustomImage
        source={require('../../assets/advertiseTest/theme-ad-img-winter.png')}
      />

      <GradientContainer
        start={{x: 0, y: 0}}
        end={{x: 0, y: 1}}
        locations={[0, 0.465, 1]}
        colors={[
          'rgba(0, 0, 0, 0)',
          'rgba(0, 0, 0, 0.06)',
          'rgba(0, 0, 0, 0.3)',
        ]}>
        <TextContainer>
          <TEXT>눈 덮인 설산!</TEXT>
          <TEXT>겨울철 등산로 BEST 10</TEXT>
        </TextContainer>
      </GradientContainer>

      <BottunContainer>
        <BUTTON onPress={() => console.log('관련 게시글 보러가기')}>
          <ButtonText>관련 게시글 보러가기</ButtonText>
        </BUTTON>
      </BottunContainer>
    </Container>
  );
}

const Container = styled.View`
  display: flex;
  margin: 12px 16px;
  height: 128px;
  overflow: hidden;
  justify-content: flex-end;

  border-radius: 12px 12px 4px 4px;
`;

const CustomImage = styled.Image`
  position: absolute;
  width: 100%;
  height: 100%;
`;

const GradientContainer = styled(LinearGradient)`
  height: 91px;

  /* background-color: linear-gradient(
    180deg,
    rgba(0, 0, 0, 0.3) 10.5%,
    rgba(0, 0, 0, 0.06) 46.5%,
    rgba(0, 0, 0, 0) 100%
  ); */
`;

const TextContainer = styled.View`
  position: absolute;
  left: 15px;
  bottom: 8px;
`;

const TEXT = styled(Text7Bold)`
  color: ${GlobalColor.white};
  font-size: 16px;
  letter-spacing: -0.2px;
`;

const BottunContainer = styled.View`
  display: flex;
  justify-content: center;
  align-items: center;
  width: 100%;
  height: 37px;

  background-color: rgba(215, 220, 229, 0.8);
`;

const BUTTON = styled.Pressable`
  display: flex;
  width: 70%;
  height: 29px;
  justify-content: center;
  align-items: center;
  gap: 6px;
  flex-shrink: 0;

  border-radius: 4px;
  background-color: ${GlobalColor.white};
`;

const ButtonText = styled(Text5Medium)`
  color: ${GlobalColor.gray120};
  font-size: 13px;
  letter-spacing: -0.162px;
`;
