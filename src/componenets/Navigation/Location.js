import {styled} from 'styled-components';

import GlobalColor from '../../GlobalColor';
import {CourseLocationIcon} from '../../assets/svg/Navigation';
import {Text5Medium} from '../FontText';

export default function Location({state}) {
  return (
    <Container style={{display: state !== 'ready' ? 'flex' : 'none'}}>
      <CourseLocationIcon />
      <CustomText>location</CustomText>
    </Container>
  );
}

const Container = styled.View`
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
