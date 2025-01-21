import {useSafeAreaInsets} from 'react-native-safe-area-context';
import {useState} from 'react';
import styled from 'styled-components/native';

import {SEARCH_MOUNTAIN} from '../../constants/StorageKeys';

import SearchBox from '../../components/Search/SearchBox';
import RecentSearch from '../../components/Search/RecentSearch';
import SearchResult from '../../components/Search/SearchResult';
import HeaderBox from '../../components/HeaderBox';

// 애니메이션?
// 검색하기 상자가 위로 스윽 올라가면서 화면이 자연스레 전환되는 애니메이션

export default function MountainSearch() {
  const insets = useSafeAreaInsets();
  const [search, setSearch] = useState('');

  return (
    <Container
      style={{
        paddingTop: insets.top,
        paddingRight: insets.right,
        paddingBottom: insets.bottom,
        paddingLeft: insets.left,
      }}>
      <HeaderBox />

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

const ContentContainer = styled.View`
  flex: 1;
  display: flex;
  margin: 0 16px;
`;
