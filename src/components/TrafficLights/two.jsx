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
          borderRadius: "50px",
          height: "70px",
          backgroundColor: cycle?.color === color ? color : "white",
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
      setNextCycle((prev) => {
        console.log(">>>>> prev = ", JSON.stringify(prev));
        console.log(`>>>>> timeRef.current = ${timeRef.current}`);

        if (timeRef.current >= prev?.time) {
          if (prev.color === "yellow") {
            timeRef.current = 0;
            return { color: "red", time: 15 };
          } else if (prev.color === "red") {
            timeRef.current = 0;
            return { color: "green", time: 10 };
          } else if (prev.color === "green") {
            timeRef.current = 0;
            return { color: "yellow", time: 5 };
          }
        } else {
          timeRef.current = timeRef.current + 1;
          return prev;
        }
      });
    }, 1000);

    return () => {
      clearInterval(intervalRef.current);
    };
  }, []); // bina dependency list

  return (
    <div
      style={{
        border: "solid 1px",
        width: "75px",
        height: "230px",
        display: "flex",
        flexDirection: "column",
        justifyContent: "space-between",
        alignItem: "center",
      }}
    >
      <Light color="red" cycle={nextCycle} />
      <Light color="green" cycle={nextCycle} />
      <Light color="yellow" cycle={nextCycle} />
    </div>
  );
}
