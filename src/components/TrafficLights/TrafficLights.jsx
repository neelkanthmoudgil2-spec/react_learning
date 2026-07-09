// traffic light component banana hai
// upar me red. then yellow then green

// yellow will remain for 5 sec
// red 30sec
// green 15sec
import { useState, useEffect, useRef } from "react";

function Light({ color, cycle }) {
  return (
    <>
      <div
        style={{
          width: "70px",
          border: "solid 1px",
          height: "70px",
          backgroundColor: cycle.color === color ? color : "white",
        }}
      ></div>
    </>
  );
}

export default function TrafficLights() {
  let [nextCycle, setNextCycle] = useState({ color: "yellow", time: 5 });
  let [time, setTime] = useState(0);
  let intervalRef = useRef(null);
  let timeRef = useRef(0);

  useEffect(() => {
    intervalRef.current = setInterval(() => {
      console.log(
        `>>>> time = ${timeRef.current} || nextCycle = ${JSON.stringify(nextCycle)}`,
      );
      if (timeRef.current === nextCycle.time) {
        if (nextCycle.color === "yellow") {
          setNextCycle({ color: "red", time: 30 });
          timeRef.current = 0;
        } else if (nextCycle.color === "red") {
          setNextCycle({ color: "green", time: 15 });
          timeRef.current = 0;
        } else if (nextCycle.color === "green") {
          setNextCycle({ color: "yellow", time: 5 });
          timeRef.current = 0;
        }
      } else {
        timeRef.current = timeRef.current + 1;
      }
    }, 1000);

    return () => {
      clearInterval(intervalRef.current);
    };
  }, [nextCycle]);

  return (
    <>
      <Light color="red" cycle={nextCycle} />
      <Light color="green" cycle={nextCycle} />
      <Light color="yellow" cycle={nextCycle} />
    </>
  );
}
