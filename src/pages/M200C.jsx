import { GlobalColor } from "../GlobalStyles.js";
import { styled } from "styled-components";

import Certification from "../components/navi/Certification.js";
import MapButtons from "../components/navi/MapButtons.js";
import DimensionToggle from "../components/navi/DimensionToggle.js";
import Information from "../components/navi/Information.js";
import Footer from "../components/common/Footer.jsx";

export default function Navi() {
  return (
    <>
      <Map>
        <Certification />

        <BottomContainer>
          <MapButtons />
          <DimensionToggle />
        </BottomContainer>

        <Information />
      </Map>

      <Footer activeItem={"navi"} />
    </>
  );
}

const Map = styled.div`
  position: relative;
  background-color: ${GlobalColor.GrayScale[30]};
  width: 100%;
  height: calc(100vh - 54px);

  지도 보여주는 api 를 이 div에 넣는것으로 고려하고 만들었어요.
  이게 안되면 Map 에서 UI 로 이름 바꾸고 따로 맵 보여주는 컴포넌트를 만드는 것도 좋을 것 같아요
`;

const BottomContainer = styled.div`
  position: absolute;
  width: 100%;
  display: flex;
  align-items: end;
  margin-bottom: 12px;

  bottom: 162.5px;
  // turned into
  bottom: 262.5px;
  // Information 컴포넌트의 state 가 바뀜에 따라 bottom이 바뀌어야하는데
  // 원래는 잘 될 것이 컴포넌트화를 시키니 변수가 분리되어 어떻게 적용시켜야 할 지
  // 아이디어가 안 떠오르네요. 좋은 방법이 있으면 알려주세요..
  // 완등 인증 버튼도 마찬가지에요.
`;
