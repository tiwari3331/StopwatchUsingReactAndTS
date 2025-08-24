import React, { useEffect, useRef, useState } from 'react';
import './app.css';
export const App: React.FC = () => {
  const [time, setTime] = useState<number>(0);
  const timeCounterRef = useRef<number | null>(null);
  // const timeCounterRef=useRef<ReturnType <typeof setInterval> | null>(null);
  const [isRunning, setIsRunning] = useState<boolean>(false);

  const start = (): void => {
    if (!isRunning) {
      setIsRunning(true);
      timeCounterRef.current = setInterval(() => {
        setTime((time) => time + 1);
      }, 1000);
    }
  };

  const stop = (): void => {
    if (isRunning) {
      setIsRunning(false);
      if (timeCounterRef.current) {
        clearInterval(timeCounterRef.current);
        timeCounterRef.current = null;
      }
    }
  };

  const reset = (): void => {
    stop();
    setTime(0);
  };

  useEffect(() => {
    return () => {
      if (timeCounterRef.current) clearInterval(timeCounterRef.current);
    };
  }, []);

  const ConvertIntoHHMMSSFormat = (time: number): string => {
    const hh: number | string = Math.floor(time / 3600);
    const mm: number | string = Math.floor((time % 3600) / 60);
    const ss: number | String = time % 60;
    let exactTimeInHHMMSSFormat = '';
    if (hh <= 9) {
      exactTimeInHHMMSSFormat += '0' + hh;
    } else {
      exactTimeInHHMMSSFormat += hh;
    }
    if (mm <= 9) {
      exactTimeInHHMMSSFormat += '0' + mm;
    } else {
      exactTimeInHHMMSSFormat += mm;
    }
    if (ss <= 9) {
      exactTimeInHHMMSSFormat += '0' + ss;
    } else {
      exactTimeInHHMMSSFormat += ss;
    }
    return exactTimeInHHMMSSFormat;
  };

  return (
    <div className="main">
      {/* SGN JMS */}
      <h4>{ConvertIntoHHMMSSFormat(time)}</h4>
      <button onClick={!isRunning ? start : stop}>
        {isRunning ? 'Stop' : 'Start'}
      </button>
      {/* <button onClick={stop}></button> */}
      <button onClick={reset}>Reset</button>
    </div>
  );
};
