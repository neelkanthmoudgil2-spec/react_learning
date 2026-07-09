import React, { useState } from "react";
import Bar from "./Bar";

const ProgressBar = () => {
  const [bars, setBars] = useState([]);
  return (
    <>
      <div style={{ margin: "2rem" }}>
        <button
          onClick={() => {
            setBars((prev) => [...prev, 1]);
          }}
        >
          Add
        </button>
      </div>

      <div>
        {bars?.map(() => (
          <Bar />
        ))}
      </div>
    </>
  );
};

export default ProgressBar;
