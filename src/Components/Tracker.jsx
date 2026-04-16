import React, { useEffect, useRef, useState } from "react";
import Button from "./Button";

const Tracker = () => {
  const [count, setCount] = useState(0);
  const countref = useRef();
  useEffect(() => {
    countref.current = count;
  }, [count]);
  const handleIncrease = () => {
    setCount((prev) => {
      return prev + 1;
    });
  };
  const handleDecrease = () => {
    setCount((prev) => {
      return prev - 1;
    });
  };

  return (
    <div>
      <p>Current value : {count}</p>
      <p>Previous value : {countref.current}</p>
      <Button
        data={{
          txt: "Increase",
          handleClick: handleIncrease,
        }}
      />
      <br />
      <Button
        data={{
          txt: "decrease",
          handleClick: handleDecrease,
        }}
      />
    </div>
  );
};

export default Tracker;
