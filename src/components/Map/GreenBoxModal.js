import styled from 'styled-components/native';

import GlobalColor from '../../GlobalColor';
import {Text5Medium} from '../FontText';
import {useMapContext} from '../../context/MapContext';
import {ModalState} from '../../constants/Map';

export default function GreenBoxModal({head, children}) {
  const {setModalState} = useMapContext();

  return (
    <Container transparent={true} statusBarTranslucent={true}>
      <BackGround onPress={() => setModalState(ModalState.NULL)}>
        <GreenBox>
          <HeadText>{head}</HeadText>
          {children}
        </GreenBox>
      </BackGround>
    </Container>
  );
}

const Container = styled.Modal``;

const BackGround = styled.Pressable`
  flex: 1;
  display: flex;
  align-items: center;
  justify-content: center;
  background-color: rgba(0, 0, 0, 0.5);
`;

// BackGround 에 감싸져있어서 초록 상자를 터치해도 꺼지지 않도록 Pressable로 함.
const GreenBox = styled.Pressable`
  width: 80%;
  border-radius: 16px;
  border: 1px solid ${GlobalColor.Main.main};
  background: ${GlobalColor.white};
  /* padding: 20px; */
`;

const HeadText = styled(Text5Medium)`
  color: ${GlobalColor.GrayScale[110]};
  font-size: 15px;
  margin: 20px 0 10px 20px;
`;
