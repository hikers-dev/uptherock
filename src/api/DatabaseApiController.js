import axios from 'axios';

import {TOKEN_URL} from '../constants/Tokens';

const headers = {
  headers: {'Content-Type': 'application/x-www-form-urlencoded'},
};

class RequestService {
  duplicatedPhoneGet = phoneNumber =>
    axios.get(`${TOKEN_URL}/auth/duplicate-phone`, {
      params: {phoneNumber},
      headers: {'Content-Type': 'application/x-www-form-urlencoded'},
    });

  sendSMSPost = phoneNumber =>
    axios.post(
      `${TOKEN_URL}/auth/request-auth-code`,
      {
        phoneNumber,
      },
      headers,
    );

  verifySMSPost = (phoneNumber, verificationCode) =>
    axios.post(
      `${TOKEN_URL}/auth/check-auth-code`,
      {
        phoneNumber,
        verificationCode,
      },
      headers,
    );

  duplicatedNicknameGet = userId =>
    axios.get(`${TOKEN_URL}/auth/duplicate-nickname`, {
      params: {userId},
      headers: {'Content-Type': 'application/x-www-form-urlencoded'},
    });

  signUpPost = (userId, phoneNumber, age, sex, height, weight) =>
    axios.post(
      `${TOKEN_URL}/auth/register`,
      {
        userId,
        phoneNumber,
        age: Number(age),
        sex,
        height: Number(height),
        weight: Number(weight),
      },
      {headers: {'Content-Type': 'application/json'}},
    );
}

export default new RequestService();
