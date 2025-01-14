import {useState} from 'react';
import {Dimensions, Image} from 'react-native';
import styled from 'styled-components/native';

import GlobalColor from '../../GlobalColor';
import {Text6SemiBold} from '../FontText';
import {useHomeContext} from '../../context/HomeContext';
import Icons from '../../assets/svg';

export default function Filters() {
  const {selectedFilter, setSelectedFilter} = useHomeContext();

  const filters = [
    {text: '⛰낮은산', icon: null},
    {text: '🏔중간산', icon: null},
    {text: '🗻높은산', icon: null},
    {text: '🌋엄높산', icon: null},
    {
      text: '명산100',
      icon: (
        <Image
          source={require('../../assets/filters/sanrimchung.png')}
          style={{width: 14, height: 18.667}}
        />
      ),
    },
    {
      text: '4 이상',
      icon: props => <Icons.StarIcon {...props} />,
    },
    {text: '대중교통가능', icon: null},
    {text: '겨울 설경', icon: null},
    {
      text: '가을 단풍',
      icon: (
        <Image
          source={require('../../assets/filters/maple.png')}
          style={{width: 19, height: 19}}
        />
      ),
    },
    {text: '봄 철쭉', icon: null},
    {text: '여름 계곡', icon: null},
    {text: '실시간인기', icon: null},
  ];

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
            ? icon({focused: selectedFilter === index})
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
