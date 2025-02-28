import styled from 'styled-components/native';
import CommonStructure from '../../components/History/CommonStructure';

import GlobalColor from '../../GlobalColor';
import {
  Text4Regular,
  Text6SemiBold,
  Text7Bold,
} from '../../components/FontText';
import {useHistoryContext} from '../../context/HistoryContext';

export default function Info() {
  const {userNickname} = useHistoryContext();

  return (
    <CommonStructure head={'이번 달 분석결과'}>
      <Container>
        <TotalGrade>
          종합 성적: <GradeText>{'B'}</GradeText>
        </TotalGrade>
        <Compare>
          <Item>
            <Dot style={{backgroundColor: GlobalColor.GrayScale[60]}} />
            <CompareText>오르락 평균</CompareText>
          </Item>
          <Item>
            <Dot style={{backgroundColor: GlobalColor.Main.main}} />
            <CompareText>{userNickname}님</CompareText>
          </Item>
        </Compare>

        <CustomImage source={require('@/assets/test_images/Chart.png')} />

        <준비중상자>
          <준비중화면Text>분석 서비스는 중비중입니다.</준비중화면Text>
        </준비중상자>
      </Container>
    </CommonStructure>
  );
}

const 준비중상자 = styled.View`
  bottom: 200px;
  margin: auto;
  align-items: center;
  justify-content: center;
  width: 284px;
  height: 71px;
  background: ${GlobalColor.GrayScale[60]};
`;
const 준비중화면Text = styled(Text7Bold)`
  color: ${GlobalColor.black};
`;

const Container = styled.View`
  padding: 0 16px;
  padding-top: 10px;
`;

const TotalGrade = styled(Text6SemiBold)`
  color: ${GlobalColor.GrayScale[100]};
  font-size: 16px;
  margin-bottom: 5px;
`;
const GradeText = styled(Text7Bold)`
  color: ${GlobalColor.Main.main};
  font-size: 18px;
`;

const Compare = styled.View`
  padding-left: 6px;
`;
const Item = styled.View`
  flex-direction: row;
  align-items: center;
  gap: 4px;
`;
const Dot = styled.View`
  width: 8px;
  height: 8px;
  border-radius: 4px;
`;
const CompareText = styled(Text4Regular)`
  color: ${GlobalColor.GrayScale[70]};
  font-size: 13px;
`;

const CustomImage = styled.Image`
  margin: 0 auto;
`;
