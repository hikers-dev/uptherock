import { styled } from "styled-components";

import course_location from "../../assets/navi/CourseLocation.svg";

export default function Location({ state }) {
  return (
    <>
      <Container style={{ display: state !== "ready" ? "flex" : "none" }}>
        <img src={course_location} alt="location" />
        text
      </Container>
    </>
  );
}

const Container = styled.div`
  width: 100%;
  height: 36px;
  padding: 0px 16px;
  box-sizing: border-box;
  justify-content: center;
  align-items: center;
  gap: 5px;

  border-radius: 4px;
  background: var(--gray20, #f4f6fa);

  .img {
    width: 16px;
    height: 16px;
    flex-shrink: 0;
  }

  color: var(--gray100, var(--gray100, #475067));
  text-align: center;
  font-feature-settings: "liga" off, "clig" off;
  font-family: Pretendard-5;
  font-size: 14px;
  line-height: 150%; /* 21px */
  letter-spacing: -0.175px;
`;

// 위치 정보 불러오는 기능 넣으면 될 듯.
