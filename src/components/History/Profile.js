import {useEffect, useState} from 'react';
import styled from 'styled-components/native';

import RequestService from '../../api/DatabaseApiController';
import {AGE, SEX} from '../../constants/StorageKeys';
import {getItemByString} from '../../api/AsyncStorage';
import {useHistoryContext} from '../../context/HistoryContext';
import GlobalColor from '@/GlobalColor';
import {Text4Regular, Text6SemiBold, Text7Bold} from '../FontText';

export default function Profile() {
  const {userNickname, getBadgesCount} = useHistoryContext();
  const [age, setAge] = useState('');
  const [sex, setSex] = useState('');
  const [hikeCount, setHikeCount] = useState(0);

  useEffect(() => {
    const fetchInfo = async () => {
      await getItemByString(AGE).then(res => setAge(res));
      await getItemByString(SEX).then(res => setSex(res));
    };

    RequestService.getHikeCount(userNickname)
      .then(req => setHikeCount(req.data))
      .catch(err => console.log(`[src/components/History/Profile.js]: ${err}`));
    fetchInfo();
  }, []);

  const calcAge = () => {
    const year = new Date().getFullYear();
    return ((year - age.slice(0, 4) + 1) / 10).toFixed(0);
  };

  return (
    <Container>
      <InfoContainer>
        <Name>{userNickname}</Name>
        <InfoDetail>
          <InfoText>{age ? `${calcAge()}0대` : '알수없음'}</InfoText>
          <Dot />
          <InfoText>{sex}</InfoText>
          <Line />
          <InfoText>
            등산<NumberText>{hikeCount}</NumberText>회
          </InfoText>
          <Line />
          <InfoText>
            배지수<NumberText>{getBadgesCount()}</NumberText>
          </InfoText>
        </InfoDetail>
      </InfoContainer>
      <ProfileImage />
    </Container>
  );
}

const Container = styled.View`
  border-width: 8px;
  border-color: ${GlobalColor.GrayScale[20]};
  padding: 20px;
  flex-direction: row;
  justify-content: space-between;
`;
const InfoContainer = styled.View`
  gap: 3px;
`;
const Name = styled(Text6SemiBold)`
  color: ${GlobalColor.GrayScale[130]};
  font-size: 18px;
  letter-spacing: -0.225px;
`;
const InfoDetail = styled.View`
  flex-direction: row;
  align-items: center;
  gap: 5px;
`;
const InfoText = styled(Text4Regular)`
  color: ${GlobalColor.GrayScale[110]};
  font-size: 14px;
  letter-spacing: -0.175px;
`;
const NumberText = styled(Text7Bold)`
  color: ${GlobalColor.Main.main};
  font-size: 14px;
  letter-spacing: -0.175px;
`;
const Dot = styled.View`
  width: 3px;
  height: 3px;
  border-radius: 3px;
  background: ${GlobalColor.GrayScale[40]};
`;
const Line = styled.View`
  width: 1px;
  height: 80%;
  background: ${GlobalColor.GrayScale[40]};
`;
const ProfileImage = styled.View`
  width: 90px;
  height: 90px;
  border-radius: 45px;
  background: ${GlobalColor.GrayScale[40]};
`;
