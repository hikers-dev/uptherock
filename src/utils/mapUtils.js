// 📌 Map Matching API 호출 (보정된 경로 가져오기)
export const fetchMatchedRoute = async locations => {
  if (locations.length < 2) return null;

  const accessTokenPK =
    'sk.eyJ1IjoiaHl1bmpvbmciLCJhIjoiY203b2FicmdpMDB0YTJrc2Rld2l3dXUybCJ9.mZcOlrElVaSOl6sy_oDPSg';
  const profile = 'walking'; // 'walking', 'cycling', 'driving' 가능
  const coordinates = locations.map(loc => loc.join(',')).join(';');
  const url = `https://api.mapbox.com/matching/v5/mapbox/${profile}/${coordinates}?geometries=geojson&access_token=${accessTokenPK}`;

  try {
    const response = await fetch(url);
    const data = await response.json();

    if (data.code === 'Ok') {
      console.log('✅ Map Matching API 응답:', data);
      return data.matchings[0].geometry.coordinates;
    } else {
      console.error('❌ Map Matching API 에러:', data);
      return null;
    }
  } catch (error) {
    console.error('❌ Map Matching API 요청 실패:', error);
    return null;
  }
};

// 📌 이동 거리 계산 (하버사인 공식 사용)
export const haversine = (coord1, coord2) => {
  if (!coord1 || !coord2) return 0;

  const toRad = value => (value * Math.PI) / 180;
  const R = 6371e3; // 지구 반지름 (미터)
  const lat1 = toRad(coord1[1]);
  const lat2 = toRad(coord2[1]);
  const deltaLat = toRad(coord2[1] - coord1[1]);
  const deltaLon = toRad(coord2[0] - coord1[0]);

  const a =
    Math.sin(deltaLat / 2) * Math.sin(deltaLat / 2) +
    Math.cos(lat1) *
      Math.cos(lat2) *
      Math.sin(deltaLon / 2) *
      Math.sin(deltaLon / 2);
  const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));

  return R * c; // 결과값: 미터 단위 거리
};

// 📌 칼로리 소모량 계산
export const calculateCaloriesBurned = (totalTime, met = 7, weight = 70) => {
  if (!totalTime) return 0;
  const hours = totalTime / (1000 * 60 * 60); // 밀리초 → 시간 변환
  return met * weight * hours;
};
