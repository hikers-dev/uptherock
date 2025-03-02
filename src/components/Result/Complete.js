import {useState} from 'react';
import styled from 'styled-components/native';

import {useResultContext} from '../../context/ResultContext';
import {Text5Medium, Text7Bold} from '../../components/FontText';
import Icons from '../../assets/svg';
import LinearGradient from 'react-native-linear-gradient';

export default function Complete({isHistory = false}) {
  const {mountainName, climbDate, mountainPeakName, isCompleted} =
    useResultContext();
  const [imgHeight, setImgHeight] = useState(0);

  const imgHeightSetting = e =>
    setImgHeight((e.nativeEvent.layout.width * 8) / 17);

  return (
    <>
      {isHistory ? (
        <>
          <GradientImgContainer
            onLayout={imgHeightSetting}
            style={{height: imgHeight}}
            start={{x: 0, y: 0}}
            end={{x: 0, y: 1}}
            locations={[0.5, 0.7, 1]}
            colors={[
              'rgba(0, 0, 0, 0.24)',
              'rgba(0, 0, 0, 0.34)',
              'rgba(0, 0, 0, 0.74)',
            ]}>
            <TextContainer>
              <MountainName>{mountainName}</MountainName>
              <When>{climbDate}</When>
            </TextContainer>

            <CustomImage
              source={require('../../assets/test_images/mountain-1.png')}
            />
          </GradientImgContainer>
        </>
      ) : (
        <>
          <MountainImg onLayout={imgHeightSetting} style={{height: imgHeight}}>
            <Icons.CheckCircleIcon size={40} />

            {/* <LittleGray /> */}

            <CustomImage
              source={require('../../assets/test_images/mountain-1.png')}
            />
          </MountainImg>

          <CompleteText>
            {isCompleted
              ? `${mountainName} ${mountainPeakName} 완등!`
              : `${mountainName} 등산완료`}
          </CompleteText>
          <CompleteTimeText>{climbDate}</CompleteTimeText>
        </>
      )}
    </>
  );
}

// 산 이미지 박스
const GradientImgContainer = styled(LinearGradient)`
  width: 100%;
  border-radius: 16px;
  overflow: hidden;
  /* align-items: center; */
  justify-content: center;
`;
const MountainImg = styled.View`
  width: 100%;
  border-radius: 16px;
  overflow: hidden;
  align-items: center;
  justify-content: center;
`;
// const LittleGray = styled.View`
//   flex: 1;
//   position: absolute;
//   background: rgba(0, 0, 0, 0.24);
// `;
const TextContainer = styled.View`
  flex: 1;
  justify-content: flex-end;
  padding: 0 0 16px 20px;
`;
const MountainName = styled(Text7Bold)`
  color: ${GlobalColor.white};
  font-size: 27px;
  letter-spacing: -0.337px;
  margin-bottom: 3px;
`;
const When = styled(Text5Medium)`
  color: ${GlobalColor.white};
  font-size: 14px;
  letter-spacing: -0.175px;
`;
const CustomImage = styled.Image`
  position: absolute;
  z-index: -1;
  width: 100%;
`;

// 등산완료 텍스트
const CompleteText = styled(Text7Bold)`
  color: ${GlobalColor.GrayScale[130]};
  font-size: 27px;
  letter-spacing: -0.337px;
`;
const CompleteTimeText = styled(Text7Bold)`
  color: ${GlobalColor.GrayScale[90]};
  font-size: 14px;
  letter-spacing: -0.175px;
  padding-bottom: 13px;
`;
