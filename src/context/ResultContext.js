import {createContext, useState, useContext} from 'react';

const ResultContext = createContext();

export function ResultProvider({children}) {
  const [scrollAble, setScrollAble] = useState(true);
  const [mountainName, setMountainName] = useState('');
  const [mountainPeakName, setMountainPeakName] = useState('');
  const [climbDate, setClimbDate] = useState('');
  const [geojsonCoordinates, setGeojsonCoordinates] = useState('[]');
  // unit: m
  const [distance, setDistance] = useState(0.0);
  // unit: km/h
  const [speed, setSpeed] = useState(0.0);
  // unit:
  const [caloriesBurned, setCaloriesBurned] = useState(0);
  // unit: second
  const [totalTime, setTotalTime] = useState(0);
  // unit: second
  const [restTime, setRestTime] = useState(0);
  // unit: m
  const [accumulatedAltitude, setAccumulatedAltitude] = useState(0);
  const [isCompleted, setIsCompleted] = useState(false);

  return (
    <ResultContext.Provider
      value={{
        scrollAble,
        setScrollAble,
        mountainName,
        setMountainName,
        mountainPeakName,
        setMountainPeakName,
        climbDate,
        setClimbDate,
        geojsonCoordinates,
        setGeojsonCoordinates,
        distance,
        setDistance,
        speed,
        setSpeed,
        caloriesBurned,
        setCaloriesBurned,
        totalTime,
        setTotalTime,
        restTime,
        setRestTime,
        accumulatedAltitude,
        setAccumulatedAltitude,
        isCompleted,
        setIsCompleted,
      }}>
      {children}
    </ResultContext.Provider>
  );
}

export function useResultContext() {
  return useContext(ResultContext);
}
