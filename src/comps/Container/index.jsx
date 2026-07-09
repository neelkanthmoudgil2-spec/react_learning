import React, { useState } from "react";
import Card from "../Card";
import CountContext from "../../Contexts/CountContext";

const Container = () => {
  const [count, setCount] = useState(0);
  console.log(">> Container renders");

  return (
    <div>
      <CountContext.Provider value={count}>
        <Card />
        <div>
          <button
            onClick={() => {
              setCount((prev) => prev + 1);
            }}
          >
            +
          </button>
          <button
            onClick={() => {
              setCount((prev) => prev - 1);
            }}
          >
            -
          </button>
        </div>
      </CountContext.Provider>
    </div>
  );
};

export default Container;
