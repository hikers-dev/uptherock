import { useState, useEffect } from "react";
import { styled } from "styled-components";

import start from "../../assets/navi/Start.svg";
import stop from "../../assets/navi/Stop.svg";

import Location from "./Location";

export default function Information({ state, setState }) {
  const [elapsedTime, setElapsedTime] = useState(0); // 총 시간(초 단위)
  const [position, setPosition] = useState({ latitude: null, longitude: null }); // 현재 위치
  const [infoValues, setInfoValues] = useState({
    distance: 0, // 이동거리 (km)
    speed: 0, // 산행속도 (km/h)
    accumulatedAltitude: 0, // 누적고도 (m)
    currentAltitude: 0, // 현재고도 (m)
  });

  // GPS 데이터를 가져오기
  useEffect(() => {
    if (state === "start") {
      const watchId = navigator.geolocation.watchPosition(
        (pos) => {
          const { latitude, longitude, altitude, speed } = pos.coords;
          calculateMetrics(latitude, longitude, altitude, speed);
          setPosition({ latitude, longitude });
        },
        (err) => console.error(err),
        { enableHighAccuracy: true }
      );

      return () => navigator.geolocation.clearWatch(watchId); // cleanup
    }
  }, [state]);

  // 이동 거리와 속도 등을 계산
  const calculateMetrics = (latitude, longitude, altitude, speed) => {
    setInfoValues((prev) => {
      const distance = prev.distance + calculateDistance(prev, { latitude, longitude });
      const currentAltitude = Math.round(altitude || 0);
      const accumulatedAltitude =
        altitude > prev.currentAltitude ? prev.accumulatedAltitude + (altitude - prev.currentAltitude) : prev.accumulatedAltitude;

      return {
        ...prev,
        distance: parseFloat(distance.toFixed(2)),
        speed: speed ? parseFloat(speed.toFixed(1)) : 0, // m/s를 km/h로 변환 가능
        accumulatedAltitude,
        currentAltitude,
      };
    });
  };

  // 두 좌표 간의 거리 계산 (Haversine formula)
  const calculateDistance = (prevPos, newPos) => {
    if (!prevPos.latitude || !prevPos.longitude) return 0;

    const R = 6371; // 지구 반지름 (km)
    const dLat = degToRad(newPos.latitude - prevPos.latitude);
    const dLon = degToRad(newPos.longitude - prevPos.longitude);
    const lat1 = degToRad(prevPos.latitude);
    const lat2 = degToRad(newPos.latitude);

    const a =
      Math.sin(dLat / 2) * Math.sin(dLat / 2) +
      Math.sin(dLon / 2) * Math.sin(dLon / 2) * Math.cos(lat1) * Math.cos(lat2);
    const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
    return R * c; // 거리 (km)
  };

  const degToRad = (deg) => deg * (Math.PI / 180);

  // 총 시간 관리
  useEffect(() => {
    let timer;
    if (state === "start") {
      timer = setInterval(() => setElapsedTime((prev) => prev + 1), 1000);
    } else {
      clearInterval(timer);
    }
    return () => clearInterval(timer);
  }, [state]);

  const formatTime = (seconds) => {
    const hrs = Math.floor(seconds / 3600);
    const mins = Math.floor((seconds % 3600) / 60);
    const secs = seconds % 60;
    return `${hrs.toString().padStart(2, "0")}:${mins
      .toString()
      .padStart(2, "0")}:${secs.toString().padStart(2, "0")}`;
  };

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
    value: [
      infoValues.distance,
      infoValues.speed,
      infoValues.accumulatedAltitude,
      infoValues.currentAltitude,
    ],
  };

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
        setState("complete");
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
        <Time>{formatTime(elapsedTime)}</Time>
      </TotalTime>

      <InfoContainer
        style={{
          display: state !== "ready" ? "flex" : "none",
        }}
      >
        {infoFeature.text.map((text, index) => (
          <div key={index}>
            {text}
            <div className="value">
              {infoFeature.value[index]}
              {infoFeature.unit[index]}
            </div>
          </div>
        ))}
      </InfoContainer>

      <ButtonsContainer>
        {buttonFeature.text.map((text, index) => (
          <button
            key={index}
            className={`button ${buttonFeature.className[index % 2]}`}
            style={{
              marginRight: index === 2 ? "29px" : "",
              display: state === buttonFeature.display[index] ? "flex" : "none",
            }}
            onClick={() => onStateChange(buttonFeature.onClick[index])}
          >
            {index < 3 ? <img src={buttonFeature.img[index]} alt="img" /> : ""}
            {text}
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
