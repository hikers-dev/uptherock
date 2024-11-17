import { styled } from "styled-components";

export default function DimensionToggle() {
  return (
    <Container>
      {/* 버튼을 눌렀을 때 활성화 된 게 옆으로 움직이게 */}
      <div className="map dd">2D 지도</div>
      <div className="map ddd">3D 지도</div>
    </Container>
  );
}

const Container = styled.div`
  // position: absolute;
  display: flex;
  width: 168px;
  height: 40px;
  padding: 4px;
  align-items: flex-start;
  flex-shrink: 0;
  margin: 0 auto;

  border-radius: 99px;
  border: 1px solid var(--gray40, #d7dce5);
  background: var(--white, #fff);

  /* box-shadow */
  box-shadow: 0px 0px 12px 0px rgba(0, 0, 0, 0.04);

  .map {
    display: flex;
    padding: 0px 16px;
    justify-content: center;
    align-items: center;
    gap: 4px;
    flex: 1 0 0;
    align-self: stretch;
    border-radius: 99px;

    text-align: center;
    font-feature-settings: "liga" off, "clig" off;
    font-family: Pretendard-7;
    font-size: 14px;
    line-height: 150%; /* 21px */
    letter-spacing: -0.175px;
  }

  .dd {
    color: var(--white, var(--white, #fff));
    background: var(--gray130, #011327);
  }

  .ddd {
    color: var(--gray60, var(--gray60, #96a0b5));
    background: var(--white, #fff);
  }
`;

// 버튼 눌렀을 때 토글 되는 기능 넣으면 될 듯.
