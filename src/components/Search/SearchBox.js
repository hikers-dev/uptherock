import styled from 'styled-components/native';

import {setItemByObject, getItemByObject} from '../../api/AsyncStorage';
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
    // 검색 데이터 가져오기
    const searchData = await getItemByObject(storageKey);

    // 중복 검색어 제거
    if (searchData.includes(search)) {
      searchData.splice(searchData.indexOf(search), 1);
    }

    // TODO: 최대 갯수 넘으면 최근 검색어 목록에서 가장 오래된 검색어 삭제

    // 스토리지 저장
    await setItemByObject(storageKey, [...searchData, search]);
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
  placeholderTextColor: GlobalColor.GrayScale[50],
})`
  flex: 1;
  margin-right: 10px;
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
