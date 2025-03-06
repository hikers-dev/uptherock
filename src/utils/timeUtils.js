// utils/timeUtils.js

export const formatTime = seconds => {
  const h = Math.floor(seconds / 3600);
  const m = Math.floor((seconds % 3600) / 60);
  const s = seconds % 60;

  return [h, m, s].map(v => String(v).padStart(2, '0')).join(':');
};

export const secToHHMM = seconds => {
  const minutes = Math.floor(seconds / 60);
  const hours = Math.floor(minutes / 60);
  let textBuilder = [];

  if (hours) textBuilder.push(`${hours}시간`);
  if (minutes || !hours) textBuilder.push(`${minutes}분`);

  return textBuilder.join(' ');
};
