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
