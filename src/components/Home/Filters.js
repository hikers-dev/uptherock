import {useState} from 'react';
import {Dimensions} from 'react-native';
import styled from 'styled-components/native';

import GlobalColor from '../../GlobalColor';
import {Text6SemiBold} from '../FontText';
import {useHomeContext} from '../../context/HomeContext';

export default function Filters() {
  const {selectedFilter, setSelectedFilter, filters} = useHomeContext();

  const onPress = index => {
    if (selectedFilter === index) {
      setSelectedFilter(null);
    } else {
      setSelectedFilter(index);
    }
  };

  return (
    <Container>
      {filters.map(({text, icon}, index) => (
        <FilterButton
          key={index}
          onPress={() => onPress(index)}
          selected={selectedFilter === index}>
          {typeof icon === 'function'
            ? icon({
                size: 16,
                color:
                  selectedFilter === index
                    ? GlobalColor.white
                    : GlobalColor.Main.main,
              })
            : icon}
          <FilterText selected={selectedFilter === index}>{text}</FilterText>
        </FilterButton>
      ))}
    </Container>
  );
}

const Container = styled.ScrollView.attrs({
  horizontal: true,
  showsHorizontalScrollIndicator: false,
  contentContainerStyle: {
    gap: 8,
    paddingHorizontal: 16,
  },
})`
  margin-left: -16px;
  width: ${Dimensions.get('window').width}px;
  margin-top: 11px;
`;

const FilterButton = styled.Pressable`
  display: flex;
  flex-direction: row;
  padding: 6px 8px;
  justify-content: center;
  align-items: center;
  gap: 3px;

  border-radius: 99px;
  background: ${props =>
    props.selected ? GlobalColor.Main.main : GlobalColor.white};
`;

const FilterText = styled(Text6SemiBold)`
  color: ${props =>
    props.selected ? GlobalColor.white : GlobalColor.GrayScale[130]};
  text-align: center;
  font-size: 13px;
  letter-spacing: -0.162px;
`;
