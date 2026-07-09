import React, { useContext } from "react";
import CountContext from "../../Contexts/CountContext";

const Text = () => {
  const count = useContext(CountContext);
  console.log(">> Text renders");

  return <div>{count}</div>;
};

export default Text;
