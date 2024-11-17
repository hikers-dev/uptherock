import { styled } from "styled-components";

import certification from "../../assets/navi/Certification.svg";

export default function Certification({ state }) {
  return (
    <Container
      style={{
        display: state !== "ready" ? "inline-flex" : "none",
      }}
    >
      <img src={certification} alt="certification" />
      완등인증
    </Container>
  );
}

const Container = styled.div`
  position: absolute;
  padding: 8px 12px;
  justify-content: center;
  align-items: center;
  gap: 6px;
  margin: 59px 0 0 16px;

  border-radius: 4px;
  border: 1px solid var(--main80, #489e4f);
  background: var(--main, #5ac563);

  color: var(--white, var(--white, #fff));
  text-align: center;
  font-feature-settings: "liga" off, "clig" off;
  font-family: Pretendard-5;
  font-size: 13px;
  line-height: 150%; /* 19.5px */
  letter-spacing: -0.162px;
`;

// 버튼을 누르면 완등 인증하시겠습니까? 컴포넌트 뜨면 될 듯.
