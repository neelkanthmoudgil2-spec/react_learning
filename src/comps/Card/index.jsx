import React from "react";
import Text from "../Text";

const Card = () => {
  console.log(">> Card renders");

  return (
    <div>
      <Text />
    </div>
  );
};

export default React.memo(Card);
