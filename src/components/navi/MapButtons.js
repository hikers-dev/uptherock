import { styled } from "styled-components";

import photo from "../../assets/navi/Photo.svg";
import weather from "../../assets/navi/Weather.svg";
import location from "../../assets/navi/Location.svg";

export default function MapButtons() {
  return (
    <Container>
      <div className="photo">
        <img src={photo} alt="photo-image" />
        촬영
      </div>
      <div className="weather">
        <img src={weather} alt="weather" />
        날씨
      </div>
      <div className="location">
        <img src={location} alt="location" />
        위치
      </div>
    </Container>
  );
}

const Container = styled.div`
  position: absolute;
  display: inline-flex;
  flex-direction: column;
  align-items: flex-start;
  left: 12px;

  width: 40px;
  border-radius: 4px;
  border: 1px solid var(--gray40, #d7dce5);
  background: rgba(255, 255, 255, 0.9);

  .photo,
  .weather,
  .location {
    display: flex;
    width: 40px;
    min-height: 40px;
    padding: 8px 10px;
    box-sizing: border-box;
    flex-direction: column;
    justify-content: center;
    align-items: center;
    gap: 4px;

    border-bottom: 1px solid var(--gray40, #d7dce5);

    color: var(--gray110, #373f57);
    text-align: center;
    font-feature-settings: "liga" off, "clig" off;
    font-family: Pretendard-5;
    font-size: 12px;
    line-height: 100%; /* 12px */
    letter-spacing: -0.15px;
    white-space: nowrap;
  }

  .location {
    border: none;
  }

  img {
    display: flex;
    width: 20px;
    height: 20px;
    padding: 0.833px;
    justify-content: center;
    align-items: center;
  }

  .photo img {
    padding: 2.5px 1.667px;
  }
`;

// 버튼마다 기능 넣으면 될 듯.
