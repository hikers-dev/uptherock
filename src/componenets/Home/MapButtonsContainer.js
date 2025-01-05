import {useNavigation} from '@react-navigation/native';
import styled from 'styled-components/native';

import SearchBox from '../Search/SearchBox';
import Filters from './Filters';

export default function MapButtonsContainer() {
  const navigation = useNavigation();

  return (
    <Container>
      <SearchButton
        onPress={() => {
          navigation.navigate('Search');
        }}>
        <SearchBox justbutton={true} />
      </SearchButton>

      <Filters />
    </Container>
  );
}

const Container = styled.View`
  margin: 12px 16px;
  align-items: center;
`;

const SearchButton = styled.Pressable`
  width: 100%;
  height: 46px;
`;
