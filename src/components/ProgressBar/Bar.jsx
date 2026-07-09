import React, { useState, useEffect, useRef } from "react";
import "./style.css";

const Bar = () => {
  const [width, setWidth] = useState(0);
  const [runIterval, setRunInterval] = useState(true);
  const timeRef = useRef(0);

  useEffect(() => {
    let interval;

    if (runIterval) {
      interval = setInterval(() => {
        if (timeRef?.current < 2000) {
          setWidth((prev) => prev + 5);
          timeRef.current = timeRef.current + 50;
        } else if (timeRef?.current >= 2000) {
          setRunInterval(false);
        }
      }, 100);
    }

    return () => {
      clearInterval(interval);
    };
  }, [runIterval]);

  return (
    <div className="conatiner">
      <div className="progress" style={{ width: `${width}%` }}></div>
    </div>
  );
};

export default Bar;
