import React, { useEffect, useRef, useState } from "react";

export default function TimerCounter() {
  const [time, setTime] = useState(() => {
    return parseInt(localStorage.getItem("timer-seconds")) || 0;
  });
  const [isRunning, setIsRunning] = useState(false);

  // const intervalRef = useRef(null);

  useEffect(() => {
    let interval;
    if (isRunning) {
      interval = setInterval(() => {
        setTime((prev) => {
          localStorage.setItem("timer-seconds", prev + 1);
          return prev + 1;
        });
      }, 1000);
    }

    return () => clearInterval(interval);
  }, [isRunning]);

  // Convert seconds into hh:mm:ss
  const formatTime = () => {
    const hrs = String(Math.floor(time / 3600)).padStart(2, "0");
    const mins = String(Math.floor((time % 3600) / 60)).padStart(2, "0");
    const secs = String(time % 60).padStart(2, "0");

    return `${hrs}:${mins}:${secs}`;
  };

  const handleStart = () => {
    setIsRunning(true);
  };

  const handleStop = () => {
    setIsRunning(false);
  };

  const handleRestart = () => {
    setIsRunning(false);
    setTime(0);
    localStorage.setItem("timer-seconds", 0);
  };

  return (
    <div style={{ textAlign: "center", marginTop: "50px" }}>
      <h1>{formatTime()}</h1>

      <div style={{ display: "flex", gap: "10px", justifyContent: "center" }}>
        <button onClick={handleStart}>Start</button>
        <button onClick={handleStop}>Stop</button>
        <button onClick={handleRestart}>Restart</button>
      </div>
    </div>
  );
}
