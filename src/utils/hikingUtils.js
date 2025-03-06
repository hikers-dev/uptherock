export const calculateDistance = (lat1, lon1, lat2, lon2) => {
  const toRad = value => (value * Math.PI) / 180;
  const R = 6371e3; // 지구 반지름 (미터)

  const φ1 = toRad(lat1);
  const φ2 = toRad(lat2);
  const Δφ = toRad(lat2 - lat1);
  const Δλ = toRad(lon2 - lon1);

  const a =
    Math.sin(Δφ / 2) * Math.sin(Δφ / 2) +
    Math.cos(φ1) * Math.cos(φ2) * Math.sin(Δλ / 2) * Math.sin(Δλ / 2);

  const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));

  return R * c; // 결과값: 미터 단위 거리 반환
};

export const calculateHikingCalories = (totalTime, weight) => {
  // MET (Metabolic Equivalent of Task) 값: 일반적인 등산의 MET 값은 약 6~9 사이
  const MET = 7.5;

  // 총 소모 칼로리 계산 (칼로리 소모 공식: MET × 체중(kg) × 운동시간(시간))
  const totalCalories = MET * weight * (totalTime / 60);

  return Math.round(totalCalories); // 소수점 반올림
};
