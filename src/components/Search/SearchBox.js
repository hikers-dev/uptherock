import styled from 'styled-components/native';

import {handleRecentSearch} from '../../api/AsyncStorage';
import GlobalColor from '../../GlobalColor';
import Icons from '../../assets/svg';
import {Text4Regular} from '../FontText';

export default function SearchBox({
  justbutton = false,
  search = '',
  setSearch = null,
  storageKey = '',
}) {
  const handleSubmitEditing = async () => {
    handleRecentSearch(storageKey, search);
  };

  return (
    <Container>
      <Icons.SearchPinIcon />
      {justbutton ? (
        <SearchText>산 검색하기</SearchText>
      ) : (
        <SearchInput
          autoFocus={!justbutton}
          value={search}
          onChangeText={text => setSearch(text)}
          onSubmitEditing={handleSubmitEditing}
        />
      )}
    </Container>
  );
}

const Container = styled.View`
  display: flex;
  width: 100%;
  height: 46px;
  padding-left: 16px;
  align-items: center;
  gap: 10px;
  align-self: stretch;
  flex-direction: row;

  border-radius: 8px;
  border: 1.5px solid ${GlobalColor.Main.main};
  background: ${GlobalColor.white};
`;

const SearchInput = styled.TextInput.attrs({
  placeholder: '산 검색하기',
  placeholderTextColor: GlobalColor.GrayScale[45],
})`
  flex: 1;
  margin-right: 10px;
  color: ${GlobalColor.GrayScale[125]};
  font-family: 'Pretendard-Regular';
  font-weight: 400;
  font-size: 16px;
  letter-spacing: -0.2px;
`;

const SearchText = styled(Text4Regular)`
  color: ${GlobalColor.GrayScale[50]};
  font-size: 16px;
  letter-spacing: -0.2px;
`;
