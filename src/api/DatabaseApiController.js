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

  findUserId = phoneNumber =>
    axios.post(`${TOKEN_URL}/auth/find-user-id/${phoneNumber}`, null, {
      headers: {'Content-Type': 'application/x-www-form-urlencoded'},
    });

  postHiking = (
    userId, // String
    hikeDate, // DateTime
    mountainName, // String
    totalTime, // Double
    restTime, // Double
    distance, // Double
    speed, // Double
    accumulatedAltitude, // double
    caloriesBurned, // double
    geoJsonCoordinates, // String
    mountainId, // Long
    isCompleted, // Boolean
  ) =>
    axios.post(
      `${TOKEN_URL}/hiking`,
      {
        userId,
        hikeDate,
        mountainName,
        totalTime,
        restTime,
        distance,
        speed,
        accumulatedAltitude,
        caloriesBurned,
        geoJsonCoordinates,
        mountainId,
        isCompleted,
      },
      {headers: {'Content-Type': 'application/json'}},
    );

  getRecentHiking = userId =>
    axios.get(`${TOKEN_URL}/hiking/${userId}/recent`, {
      // params: {userId},
      headers: {'Content-Type': 'application/x-www-form-urlencoded'},
    });

  getAllHiking = (userId, page = 1, limit = 5) =>
    axios.get(`${TOKEN_URL}/hiking/${userId}/all`, {
      params: {page, limit},
      headers: {'Content-Type': 'application/x-www-form-urlencoded'},
    });

  getHikingbyId = (userId, id) =>
    axios.get(`${TOKEN_URL}/hiking/${userId}/${id}`, {
      headers: {'Content-Type': 'application/x-www-form-urlencoded'},
    });

  putRate = (id, sceneryRating, trailRating, facilityRating) =>
    axios.put(
      `${TOKEN_URL}/hiking/rating/save/${id}`,
      {
        sceneryRating,
        trailRating,
        facilityRating,
      },
      {headers: {'Content-Type': 'application/json'}},
    );

  getRate = id =>
    axios.get(`${TOKEN_URL}/hiking/rating/load/${id}`, {
      headers: {'Content-Type': 'application/x-www-form-urlencoded'},
    });

  userInfo = userId =>
    axios.post(`${TOKEN_URL}/auth/find-user-info/${userId}`, null, {
      headers: {'Content-Type': 'application/x-www-form-urlencoded'},
    });

  getHikeCount = userId =>
    axios.get(`${TOKEN_URL}/auth/count/${userId}`, {
      headers: {'Content-Type': 'application/x-www-form-urlencoded'},
    });

  deleteUserID = userId =>
    axios.delete(`${TOKEN_URL}/auth/delete/${userId}`, {
      headers: {'Content-Type': 'application/x-www-form-urlencoded'},
    });
}

export default new RequestService();
