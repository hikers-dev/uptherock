import {useState} from 'react';
import styled from 'styled-components/native';

import GlobalColor from '../../GlobalColor';
import Icons from '../../assets/svg';
import {Text7Bold} from '../FontText';

export default function GreenBoxOption({onPress, mountain}) {
  const [isPress, setIsPress] = useState(false);

  return (
    <Container
      onPressIn={() => setIsPress(true)}
      onPress={onPress}
      onPressOut={() => setIsPress(false)}
      style={{backgroundColor: isPress ? GlobalColor.GrayScale[30] : null}}>
      <Icons.SearchPinIcon />
      <OptionText>{mountain}</OptionText>
    </Container>
  );
}

const Container = styled.Pressable`
  display: flex;
  flex-direction: row;
  padding: 5px 158px 6px 26px;
  align-items: center;
  gap: 5px;
  align-self: stretch;
`;

const OptionText = styled(Text7Bold)`
  color: ${GlobalColor.GrayScale[100]};
  font-size: 16px;
`;
