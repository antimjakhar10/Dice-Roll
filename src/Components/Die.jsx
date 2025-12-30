import React from "react";
import "./RollDice.css"; // Uses the same styles

function Die({ num, rolling }) {
  const getDiceDots = () => {
    const positions = {
      1: [5],
      2: [1, 9],
      3: [1, 5, 9],
      4: [1, 3, 7, 9],
      5: [1, 3, 5, 7, 9],
      6: [1, 3, 4, 6, 7, 9],
    };

    return positions[num].map((pos) => <div key={pos} className={`dot dot-${pos}`}></div>);
  };

  return <div className={`die ${rolling ? "rolling" : ""}`}>{getDiceDots()}</div>;
}

export default Die;
