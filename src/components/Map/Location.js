import {styled} from 'styled-components/native';

import Icons from '../../assets/svg';
import GlobalColor from '../../GlobalColor';
import {Text5Medium} from '../FontText';
import {useMapContext} from '../../context/MapContext';
import {MapState, ModalState} from '../../constants/Map';

export default function Location({state}) {
  const {location, setModalState} = useMapContext();

  return (
    <Container
      style={{display: state !== MapState.IDLE ? 'flex' : 'none'}}
      onPress={() => setModalState(ModalState.SELECT)}>
      <Icons.CourseLocationIcon />
      <CustomText>{location}</CustomText>
    </Container>
  );
}

const Container = styled.Pressable`
  width: 100%;
  height: 36px;
  padding: 0px 16px;
  box-sizing: border-box;
  justify-content: center;
  align-items: center;
  gap: 5px;
  flex-direction: row;

  border-radius: 4px;
  background: ${GlobalColor.GrayScale[20]};
`;

const CustomText = styled(Text5Medium)`
  color: ${GlobalColor.GrayScale[100]};
  text-align: center;
  font-size: 14px;
  letter-spacing: -0.175px;
`;
