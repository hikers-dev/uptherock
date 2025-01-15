import {useState, useEffect} from 'react';
import styled from 'styled-components/native';

import {getItemByObject} from '../../api/AsyncStorage';
import GlobalColor from '../../GlobalColor';
import {Text6SemiBold} from '../FontText';

export default function RecentSearch({setSearch, storageKey = ''}) {
  const [recentSearch, setRecentSearch] = useState([]);

  useEffect(() => {
    const fetchRecentSearch = async () => {
      const result = await getItemByObject(storageKey);
      setRecentSearch(result);
    };
    fetchRecentSearch();
  }, []);

  return (
    <Container>
      <TEXT>최근 검색어</TEXT>
      <RecentSearchContainer>
        {recentSearch.reverse().map(item => (
          <RecentSearchItem key={item} onPress={() => setSearch(item)}>
            <ItemText>{item}</ItemText>
          </RecentSearchItem>
        ))}
      </RecentSearchContainer>
    </Container>
  );
}

const Container = styled.View`
  top: 36px;
  gap: 5px;
`;

const TEXT = styled(Text6SemiBold)`
  color: ${GlobalColor.GrayScale[130]};
  font-size: 14px;
  letter-spacing: -0.175px;
`;

const RecentSearchContainer = styled.View`
  display: flex;
  flex-direction: row;

  align-items: flex-start;
  gap: 10px;
`;

const RecentSearchItem = styled.Pressable`
  display: flex;
  padding: 6px 12px;
  justify-content: center;
  align-items: center;
  gap: 3px;

  border-radius: 99px;
  border: 1px solid ${GlobalColor.GrayScale[30]};
`;

const ItemText = styled(TEXT)`
  align-self: center;
`;
