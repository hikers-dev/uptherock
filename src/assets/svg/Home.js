import * as React from 'react';
import Svg, {
  Path,
  G,
  Defs,
  ClipPath,
  Line,
  Rect,
  Filter,
  FeFlood,
  FeColorMatrix,
  FeMorphology,
  FeOffset,
  FeComposite,
  FeBlend,
} from 'react-native-svg';

const NotificationIcon = props => (
  <Svg
    xmlns="http://www.w3.org/2000/svg"
    width={27}
    height={27}
    fill="none"
    {...props}>
    <Path
      stroke="#011327"
      strokeLinecap="round"
      strokeLinejoin="round"
      strokeWidth={2}
      d="M9.354 24c.706.622 1.632 1 2.646 1 1.015 0 1.94-.378 2.646-1M18 11a6 6 0 1 0-12 0c0 3.09-.78 5.206-1.65 6.605-.735 1.18-1.102 1.771-1.088 1.936.014.182.053.252.2.36.133.099.73.099 1.927.099h13.222c1.197 0 1.795 0 1.927-.098.147-.11.186-.179.2-.361.014-.165-.353-.755-1.087-1.936C18.78 16.206 18 14.09 18 11Z"
    />
    <G filter="url(#a)">
      <Rect
        width={6.003}
        height={6.002}
        x={19.998}
        y={0.999}
        fill="#F04452" // 빨간색 점 (알림)
        rx={3.001}
        shapeRendering="crispEdges"
      />
    </G>
    <Defs>
      <Filter
        id="a"
        width={8.002}
        height={8.001}
        x={18.998}
        y={-0.001}
        colorInterpolationFilters="sRGB"
        filterUnits="userSpaceOnUse">
        {/* <FeFlood floodOpacity={0} result="BackgroundImageFix" />
        <FeColorMatrix
          in="SourceAlpha"
          result="hardAlpha"
          values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 127 0"
        />
        <FeMorphology
          in="SourceAlpha"
          operator="dilate"
          radius={1}
          result="effect1_dropShadow_1_39517"
        />
        <FeOffset />
        <FeComposite in2="hardAlpha" operator="out" />
        <FeColorMatrix values="0 0 0 0 1 0 0 0 0 1 0 0 0 0 1 0 0 0 1 0" />
        <FeBlend in2="BackgroundImageFix" result="effect1_dropShadow_1_39517" />
        <FeBlend
          in="SourceGraphic"
          in2="effect1_dropShadow_1_39517"
          result="shape"
        /> */}
      </Filter>
    </Defs>
  </Svg>
);

const SettingsIcon = props => (
  <Svg
    xmlns="http://www.w3.org/2000/svg"
    width={24}
    height={24}
    fill="none"
    {...props}>
    <Path
      stroke="#011327"
      strokeLinecap="round"
      strokeLinejoin="round"
      strokeWidth={2}
      d="m20.35 8.923-.366-.204a2 2 0 0 1-.784-.724c-.017-.027-.033-.055-.065-.112a2.002 2.002 0 0 1-.3-1.157l.006-.425c.012-.68.018-1.022-.078-1.328a1.998 1.998 0 0 0-.417-.736c-.214-.24-.511-.412-1.106-.754l-.494-.285c-.592-.341-.889-.512-1.204-.577a1.999 1.999 0 0 0-.843.007c-.313.07-.606.246-1.191.596l-.003.002-.354.212a1.997 1.997 0 0 1-1.02.316l-.13.001-.13-.001a1.997 1.997 0 0 1-.91-.252c-.028-.015-.055-.032-.111-.066l-.357-.214c-.589-.354-.884-.53-1.199-.601a1.998 1.998 0 0 0-.846-.006c-.316.066-.612.238-1.205.582l-.003.001-.488.283-.005.004c-.588.34-.883.512-1.095.751a2 2 0 0 0-.415.734c-.095.307-.09.65-.078 1.333l.007.424c0 .065.003.097.002.128-.005.32-.087.634-.238.916l-.063.112-.065.11a2 2 0 0 1-.675.663l-.112.063-.361.2c-.602.334-.903.5-1.121.738a2 2 0 0 0-.43.73c-.1.307-.1.65-.099 1.339l.002.562c.001.683.003 1.024.104 1.329a2 2 0 0 0 .427.726c.218.236.516.402 1.113.734l.358.2a2.001 2.001 0 0 1 .86.85 2 2 0 0 1 .297 1.157l-.006.406c-.012.686-.017 1.03.079 1.337.085.272.227.523.417.736.214.24.512.412 1.106.754l.494.285c.593.341.889.512 1.204.577a2 2 0 0 0 .843-.007c.314-.07.607-.246 1.194-.598l.354-.211a1.997 1.997 0 0 1 1.02-.317l.13-.001h.13c.318.011.63.097.91.253l.092.054.376.226c.59.354.884.53 1.199.6.278.063.567.066.846.008.315-.066.613-.239 1.206-.583l.495-.287c.588-.342.883-.513 1.095-.752.19-.213.33-.463.415-.734.095-.305.089-.644.078-1.318l-.008-.44a2.001 2.001 0 0 1 .3-1.155 1.999 1.999 0 0 1 .85-.835l.002-.001.361-.2c.602-.334.903-.5 1.122-.738.194-.21.34-.459.429-.73.1-.305.1-.647.098-1.327l-.002-.574c-.001-.683-.002-1.024-.103-1.33a2.002 2.002 0 0 0-.428-.725c-.217-.236-.515-.402-1.111-.733h-.002Z"
    />
    <Path
      stroke="#011327"
      strokeLinecap="round"
      strokeLinejoin="round"
      strokeWidth={2}
      d="M8 12a4 4 0 1 0 8 0 4 4 0 0 0-8 0Z"
    />
  </Svg>
);

export {NotificationIcon, SettingsIcon};
