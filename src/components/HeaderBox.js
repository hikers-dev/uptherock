import {useNavigation} from '@react-navigation/native';
import styled from 'styled-components/native';

import Icons from '../assets/svg';
import GlobalColor from '../GlobalColor';
import {Text7Bold} from './FontText';

export default function HeaderBox({
  style,
  head = '',
  color = null,
  isShareButton = false,
}) {
  const navigation = useNavigation();

  return (
    <HeaderContainer style={style}>
      <HeaderLeft>
        <BackButton onPress={() => navigation.goBack()}>
          <Icons.SingleArrowIcon color={color} />
        </BackButton>
        <HeaderText>{head}</HeaderText>
      </HeaderLeft>
      <HeaderRight>
        {isShareButton && (
          <ShareButton onPress={() => console.log('share button')}>
            <Icons.ShareIcon />
          </ShareButton>
        )}
      </HeaderRight>
    </HeaderContainer>
  );
}

const HeaderContainer = styled.View`
  display: flex;
  padding: 12px 10px 12px 6px;
  align-items: center;
  justify-content: space-between;
  flex-direction: row;
  gap: 16px;
`;

const HeaderLeft = styled.View`
  display: flex;
  flex-direction: row;
  align-items: center;
`;
const BackButton = styled.Pressable`
  display: flex;
  width: 36px;
  height: 36px;
  padding: 6px;
  justify-content: center;
  align-items: center;
`;
const HeaderText = styled(Text7Bold)`
  color: ${GlobalColor.GrayScale[130]};
  font-size: 20px;
  letter-spacing: -0.25px;
  bottom: 2px; // 정렬 강제 맞춤
`;

const HeaderRight = styled.View`
  display: flex;
  flex-direction: row;
  align-items: center;
`;
const ShareButton = styled.Pressable`
  display: flex;
  width: 36px;
  height: 36px;
  padding: 6px;
  justify-content: center;
  align-items: center;
`;
