import {useSafeAreaInsets} from 'react-native-safe-area-context';
import {useState} from 'react';
import styled from 'styled-components/native';
import {useNavigation} from '@react-navigation/native';

import Icons from '../../assets/svg';
import {SEARCH_MOUNTAIN} from '../../constants/StorageKeys';

import SearchBox from '../../components/Search/SearchBox';
import RecentSearch from '../../components/Search/RecentSearch';
import SearchResult from '../../components/Search/SearchResult';

// 애니메이션?
// 검색하기 상자가 위로 스윽 올라가면서 화면이 자연스레 전환되는 애니메이션

export default function MountainSearch() {
  const insets = useSafeAreaInsets();
  const navigation = useNavigation();
  const [search, setSearch] = useState('');

  return (
    <Container
      style={{
        paddingTop: insets.top,
        paddingRight: insets.right,
        paddingBottom: insets.bottom,
        paddingLeft: insets.left,
      }}>
      <BackButtonContainer>
        <BackButton onPress={() => navigation.goBack()}>
          <Icons.SingleArrowIcon />
        </BackButton>
      </BackButtonContainer>

      <ContentContainer>
        <SearchBox
          search={search}
          setSearch={setSearch}
          storageKey={SEARCH_MOUNTAIN}
        />

        {search ? (
          <SearchResult search={search} />
        ) : (
          <RecentSearch setSearch={setSearch} storageKey={SEARCH_MOUNTAIN} />
        )}
      </ContentContainer>
    </Container>
  );
}

const Container = styled.View`
  flex: 1;
  display: flex;
  background-color: ${GlobalColor.white};
`;

const BackButtonContainer = styled.View`
  display: flex;
  width: 375px;
  padding: 12px 6px;
`;

const BackButton = styled.Pressable`
  display: flex;
  width: 36px;
  height: 36px;
  padding: 6px;
  justify-content: center;
  align-items: center;
`;

const ContentContainer = styled.View`
  flex: 1;
  display: flex;
  margin: 0 16px;
`;
