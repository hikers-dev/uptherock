import React from 'react';
import {Text} from 'react-native';

const CustomText = ({style, ...props}) => (
  <Text style={[{fontStyle: 'normal'}, style]} {...props} />
);

const Text1Thin = ({style, ...props}) => (
  <CustomText
    style={[{fontFamily: 'Pretendard-Thin', fontWeight: 100}, style]}
    {...props}
  />
);

const Text2ExtraLight = ({style, ...props}) => (
  <CustomText
    style={[
      {
        fontFamily: 'Pretendard-ExtraLight',
        fontWeight: 200,
      },
      style,
    ]}
    {...props}
  />
);

const Text3Light = ({style, ...props}) => (
  <CustomText
    style={[{fontFamily: 'Pretendard-Light', fontWeight: 300}, style]}
    {...props}
  />
);

const Text4Regular = ({style, ...props}) => (
  <CustomText
    style={[{fontFamily: 'Pretendard-Regular', fontWeight: 400}, style]}
    {...props}
  />
);

const Text5Medium = ({style, ...props}) => (
  <CustomText
    style={[{fontFamily: 'Pretendard-Medium', fontWeight: 500}, style]}
    {...props}
  />
);

const Text6SemiBold = ({style, ...props}) => (
  <CustomText
    style={[{fontFamily: 'Pretendard-SemiBold', fontWeight: 600}, style]}
    {...props}
  />
);

const Text7Bold = ({style, ...props}) => (
  <CustomText
    style={[{fontFamily: 'Pretendard-Bold', fontWeight: 700}, style]}
    {...props}
  />
);

const Text8ExtraBold = ({style, ...props}) => (
  <CustomText
    style={[
      {
        fontFamily: 'Pretendard-ExtraBold',
        fontWeight: 800,
      },
      style,
    ]}
    {...props}
  />
);

const Text9Black = ({style, ...props}) => (
  <CustomText
    style={[{fontFamily: 'Pretendard-Black', fontWeight: 900}, style]}
    {...props}
  />
);

export {
  Text1Thin,
  Text2ExtraLight,
  Text3Light,
  Text4Regular,
  Text5Medium,
  Text6SemiBold,
  Text7Bold,
  Text8ExtraBold,
  Text9Black,
};
