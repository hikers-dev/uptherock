import { styled } from "styled-components";

import start from "../../assets/navi/Start.svg";
import stop from "../../assets/navi/Stop.svg";

import Location from "./Location";

export default function Information({ state, setState }) {
  const buttonFeature = {
    className: ["white", "green"],
    display: ["ready", "start", "paused", "paused"],
    onClick: ["Start", "Pause", "Continue", "Complete"],
    img: [start, stop, start],
    text: ["시작", "정지", "재개", "하산 완료"],
  };

  const infoFeature = {
    text: ["이동거리", "산행속도", "누적고도", "현재고도"],
    unit: ["km", "km/h", "m", "m"],
    value: ["1.3", "3.5", "437", "395"], // 데이터 요기로 불러올 수 있게 하면 될듯?
  };

  // 어떤 버튼 눌렀는지 검사해야할 때는 이거 이용하면 될 듯.
  const onStateChange = (button) => {
    switch (button) {
      case "Start":
        setState("start");
        break;
      case "Pause":
        setState("paused");
        break;
      case "Continue":
        setState("start");
        break;
      case "Complete":
        // setState("complete");
        break;

      default:
        break;
    }
  };

  return (
    <Container style={{ height: state === "ready" ? "162.5px" : "262.5px" }}>
      <Location state={state} />

      <TotalTime>
        총 시간
        {/* 시간 정보 불러오는 기능 넣으면 될 듯. */}
        <Time>-</Time>
      </TotalTime>

      <InfoContainer
        style={{
          display: state !== "ready" ? "flex" : "none",
        }}
      >
        {[...Array(4)].map((key, index) => (
          <div key={key}>
            {infoFeature.text[index]}
            <div className="value">
              {infoFeature.value[index]}
              {infoFeature.unit[index]}
            </div>
          </div>
        ))}
      </InfoContainer>

      {/* 시작버튼 눌렀을 떄 다음 산을 등산하시겠습니까? 컴포넌트 뜨면 될 듯. */}
      {/* 하산 완료 버튼 눌렀을 때 하산을 종료하시겠습니까? 컴포넌트 뜨면 될 듯.*/}
      <ButtonsContainer>
        {[...Array(4)].map((key, index) => (
          <button
            key={key}
            className={`button ${buttonFeature.className[index % 2]}`}
            style={{
              marginRight: index === 2 ? "29px" : "",
              display: state === buttonFeature.display[index] ? "flex" : "none",
            }}
            onClick={() => onStateChange(buttonFeature.onClick[index])}
          >
            {index < 3 ? <img src={buttonFeature.img[index]} alt="img" /> : ""}
            {buttonFeature.text[index]}
          </button>
        ))}
      </ButtonsContainer>
    </Container>
  );
}

const Container = styled.div`
  position: absolute;
  display: flex;
  width: 100%;
  padding: 16px;
  box-sizing: border-box;
  flex-direction: column;
  align-items: center;
  gap: 16px;

  bottom: 0;

  border-radius: 20px 20px 0px 0px;
  background: var(--white, #fff);

  /* box-shadow */
  box-shadow: 0px 0px 12px 0px rgba(0, 0, 0, 0.04);

  transition: height 0.1s linear 0s;
`;

const TotalTime = styled.div`
  display: flex;
  width: 100%;
  padding: 0px 20px;
  flex-direction: column;
  align-items: center;
  gap: 5px;

  color: var(--gray70, var(--gray70, #8491a7));
  text-align: center;
  font-feature-settings: "liga" off, "clig" off;
  font-family: Pretendard-5;
  font-size: 13px;
  line-height: 150%; /* 19.5px */
  letter-spacing: -0.162px;
`;

const Time = styled.div`
  color: var(--gray130, var(--gray130, #011327));
  text-align: center;
  font-feature-settings: "liga" off, "clig" off;
  font-family: Pretendard;
  font-size: 26px;
  font-style: normal;
  font-weight: 700;
  line-height: 100%; /* 26px */
  letter-spacing: -0.325px;
`;

const InfoContainer = styled.div`
  display: flex;
  height: 48px;
  padding: 0px 10px;
  box-sizing: border-box;
  align-items: center;
  justify-content: space-between;
  align-self: stretch;

  div {
    display: flex;
    flex-direction: column;
    align-items: center;
    flex: 1 0 0;

    text-align: center;
    font-feature-settings: "liga" off, "clig" off;
    color: var(--gray70, var(--gray70, #8491a7));
    font-family: Pretendard-5;
    font-size: 13px;
    line-height: 150%; /* 19.5px */
    letter-spacing: -0.162px;
  }

  .value {
    color: var(--gray130, var(--gray130, #011327));

    font-family: Pretendard-7;
    font-size: 16px;
    line-height: 150%; /* 24px */
    letter-spacing: -0.2px;
  }
`;

const ButtonsContainer = styled.div`
  width: 100%;
  display: flex;
  justify-content: space-between;

  .button {
    width: 100%;
    height: 48px;
    padding: 0px 8px;
    justify-content: center;
    align-items: center;
    gap: 8px;
    align-self: stretch;

    border-radius: 8px;

    text-align: center;
    font-feature-settings: "liga" off, "clig" off;
    font-family: Pretendard-7;
    font-size: 16px;
    line-height: 150%; /* 24px */
  }

  .white {
    border: 1px solid var(--main, #5ac563);
    background-color: var(--white);

    color: var(--main, #5ac563);
  }

  .green {
    border: none;
    background: var(--main, #5ac563);

    color: var(--white, #fff);
  }
`;
