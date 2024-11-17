import { createGlobalStyle } from "styled-components";

const GlobalColor = {
  Main: {
    100: "#276C2D",
    90: "#34823A",
    80: "#489E4F",
    70: "#5AC563", // main
    main: "#5AC563",
    60: "#7BD182",
    50: "#9CDCA1",
    40: "#BDE8C1",
    30: "#CDEED0",
    20: "#DEF3E0",
    10: "#EEF9EF",
  },
  GrayScale: {
    130: "#011327", // main
    main: "#011327",
    120: "#292e41",
    110: "#373f57",
    100: "#475067",
    90: "#5c667b",
    80: "#67738e",
    70: "#8491a7",
    60: "#96a0b5",
    50: "#b4c0d3",
    40: "#d7dce5",
    30: "#eaedf4", // border
    border: "#eaedf4",
    20: "#f4f6fa",
    10: "#f8fafc",
  },
  System: {
    ERROR: "#F04452",
    SUCCESS: "#5AC563",
    INFO: "#4A7FF7",
  },
  black: "#000000",
  white: "#ffffff",
  red: "#F04452",
  green: "#F04452",
  blue: "#4A7FF7",
};

const GlobalStyles = createGlobalStyle`
  body {
    background-color: rgb(255, 252, 230);
    -webkit-user-select: none;
    user-select: none;
    margin: 0px
  }

  :root {
    --main100: #276C2D;
    --main90: #34823A;
    --main80: #489E4F;
    --main: #5AC563;
    --main60: #7BD182;
    --main50: #9CDCA1;
    --main40: #BDE8C1;
    --main30: #CDEED0;
    --main20: #DEF3E0;
    --main10: #EEF9EF;

    --gray130: #011327; main
    --gray120: #292E41;
    --gray110: #373F57;
    --gray100: #475067;
    --gray90: #5C667B;
    --gray80: #67738E;
    --gray70: #8491A7;
    --gray60: #96A0B5;
    --gray50: #B4C0D3;
    --gray40: #D7DCE5;
    --gray30: #EAEDF4; border
    --gray20: #F4F6FA;
    --gray10: #F8FAFC;

    --black: #000000;
    --white: #FFFFFF;

    --system-red: #F04452;
    --system-green: #5AC563;
    --system-blue: #4A7FF7;
  }
`;

const GlobalFonts = createGlobalStyle`
@font-face {
  font-family: 'Pretendard-1';
  src: url('https://fastly.jsdelivr.net/gh/Project-Noonnu/noonfonts_2107@1.1/Pretendard-Thin.woff') format('woff');
  font-weight: 100;
  font-style: normal;
}

@font-face {
  font-family: 'Pretendard-2';
  src: url('https://fastly.jsdelivr.net/gh/Project-Noonnu/noonfonts_2107@1.1/Pretendard-ExtraLight.woff') format('woff');
  font-weight: 200;
  font-style: normal;
}

@font-face {
  font-family: 'Pretendard-3';
  src: url('https://fastly.jsdelivr.net/gh/Project-Noonnu/noonfonts_2107@1.1/Pretendard-Light.woff') format('woff');
  font-weight: 300;
  font-style: normal;
}

@font-face {
  font-family: 'Pretendard-4';
  src: url('https://fastly.jsdelivr.net/gh/Project-Noonnu/noonfonts_2107@1.1/Pretendard-Regular.woff') format('woff');
  font-weight: 400;
  font-style: normal;
}

@font-face {
  font-family: 'Pretendard-5';
  src: url('https://fastly.jsdelivr.net/gh/Project-Noonnu/noonfonts_2107@1.1/Pretendard-Medium.woff') format('woff');
  font-weight: 500;
  font-style: normal;
}

@font-face {
  font-family: 'Pretendard-6';
  src: url('https://fastly.jsdelivr.net/gh/Project-Noonnu/noonfonts_2107@1.1/Pretendard-SemiBold.woff') format('woff');
  font-weight: 600;
  font-style: normal;
}

@font-face {
  font-family: 'Pretendard-7';
  src: url('https://fastly.jsdelivr.net/gh/Project-Noonnu/noonfonts_2107@1.1/Pretendard-Bold.woff') format('woff');
  font-weight: 700;
  font-style: normal;
}

@font-face {
  font-family: 'Pretendard-8';
  src: url('https://fastly.jsdelivr.net/gh/Project-Noonnu/noonfonts_2107@1.1/Pretendard-ExtraBold.woff') format('woff');
  font-weight: 800;
  font-style: normal;
}

@font-face {
  font-family: 'Pretendard-9';
  src: url('https://fastly.jsdelivr.net/gh/Project-Noonnu/noonfonts_2107@1.1/Pretendard-Black.woff') format('woff');
  font-weight: 900;
  font-style: normal;
}
`;

export { GlobalStyles, GlobalFonts, GlobalColor };
