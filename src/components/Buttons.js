import styled from 'styled-components/native';
import GlobalColor from '../GlobalColor';
import {
  Text1Thin,
  Text2ExtraLight,
  Text3Light,
  Text4Regular,
  Text5Medium,
  Text6SemiBold,
  Text7Bold,
  Text8ExtraBold,
  Text9Black,
} from './FontText';
import Icons from '../assets/svg';

const CustomTextList = [
  null,
  Text1Thin,
  Text2ExtraLight,
  Text3Light,
  Text4Regular,
  Text5Medium,
  Text6SemiBold,
  Text7Bold,
  Text8ExtraBold,
  Text9Black,
];

/*
const ColorStyle = {
  green: {buttonStyle: ColoredGreen, textColor: GlobalColor.white},
  white: {buttonStyle: ColoredWhite, textColor: GlobalColor.Main.main},
};

const ButtonGenerator = ({
  style,
  icon = null,
  weight,
  size,
  letterSpacing = '0px',
  children,
  variant,
  ...props
}) => {
  const TextComponent = CustomTextList[weight];
  const ButtonStyle = variant.buttonStyle;

  return (
    <ButtonStyle style={style} {...props}>
      {icon}
      <TextComponent
        style={{
          color: variant.textColor,
          size: size,
          letterSpacing: letterSpacing,
        }}>
        {children}
      </TextComponent>
    </ButtonStyle>
  );
};
*/

export const GreenButton = ({
  style,
  icon = null,
  weight,
  size,
  letterSpacing = 0,
  children,
  ...props
}) => {
  const TextComponent = CustomTextList[weight];

  return (
    <ColoredGreen style={[{borderRadius: 8}, style]} {...props}>
      {icon}
      <TextComponent
        style={{
          color: GlobalColor.white,
          fontSize: size,
          letterSpacing: letterSpacing,
        }}>
        {children}
      </TextComponent>
    </ColoredGreen>
  );
};

export const WhiteButton = ({
  style,
  icon = null,
  weight,
  size,
  letterSpacing = 0,
  children,
  ...props
}) => {
  const TextComponent = CustomTextList[weight];

  return (
    <ColoredWhite style={[{borderRadius: 8}, style]} {...props}>
      {icon}
      <TextComponent
        style={{
          color: GlobalColor.Main.main,
          fontSize: size,
          letterSpacing: letterSpacing,
        }}>
        {children}
      </TextComponent>
    </ColoredWhite>
  );
};

export const GrayButton = ({
  style,
  icon = null,
  weight,
  size,
  letterSpacing = 0,
  children,
  ...props
}) => {
  const TextComponent = CustomTextList[weight];

  return (
    <ColoredGray style={[{borderRadius: 8}, style]} {...props}>
      {icon}
      <TextComponent
        style={{
          color: GlobalColor.white,
          fontSize: size,
          letterSpacing: letterSpacing,
        }}>
        {children}
      </TextComponent>
    </ColoredGray>
  );
};

export const WhiteReviewButton = ({style, ...props}) => {
  const Container = styled.View`
    flex: 1;
    align-items: center;
  `;
  const GetOPBubble = styled.View`
    position: absolute;
    align-items: center;
    z-index: 100;
    top: -20px;
  `;
  const TextContainer = styled(Text4Regular)`
    display: flex;
    padding: 6px 8px;
    flex-direction: column;
    align-items: center;

    border-radius: 4px;
    background: ${GlobalColor.GrayScale[130]};

    color: ${GlobalColor.white};
    font-size: 12px;
    letter-spacing: -0.15px;
  `;
  const Tail = styled.View`
    position: absolute;
    z-index: 101;
    bottom: -5px;
    border-top-width: 6px;
    border-top-color: ${GlobalColor.GrayScale[130]};
    border-right-width: 5px;
    border-right-color: transparent;
    border-left-width: 5px;
    border-left-color: transparent;
  `;

  return (
    <Container>
      <GetOPBubble>
        <TextContainer>OP 획득!</TextContainer>
        <Tail></Tail>
      </GetOPBubble>
      <WhiteButton
        style={[{width: '100%'}, style]}
        weight={7}
        size={16}
        {...props}>
        상세리뷰 쓰기
      </WhiteButton>
    </Container>
  );
};

const CustomButton = styled.Pressable`
  justify-content: center;
  align-items: center;
  flex-direction: row;
  gap: 6px;

  /* border-radius: 8px; */
`;

const ColoredGreen = styled(CustomButton)`
  background: ${GlobalColor.Main.main};
`;

const ColoredWhite = styled(CustomButton)`
  border: 1px solid ${GlobalColor.Main.main};
  background: ${GlobalColor.white};
`;

const ColoredGray = styled(CustomButton)`
  background: ${GlobalColor.GrayScale[50]};
`;
