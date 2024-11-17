import { GlobalColor } from "../GlobalStyles.js";
import { styled } from "styled-components";
import { useState } from "react";

import Certification from "../components/navi/Certification.js";
import MapButtons from "../components/navi/MapButtons.js";
import DimensionToggle from "../components/navi/DimensionToggle.js";
import Information from "../components/navi/Information.js";
import Footer from "../components/common/Footer.jsx";

export default function Navi() {
  const [state, setState] = useState("ready");

  return (
    <>
      <Map>
        <Certification state={state} />

        <BottomContainer
          style={{ bottom: state === "ready" ? "162.5px" : "262.5px" }}
        >
          <MapButtons />
          <DimensionToggle />
        </BottomContainer>

        <Information state={state} setState={setState} />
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

  transition: bottom 0.1s linear 0s;
`;
