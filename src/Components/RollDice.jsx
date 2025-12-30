import React, { useState } from "react";
import Die from "./Die";
import "./RollDice.css";

function RollDice() {
  const [die1, setDie1] = useState(1);
  const [die2, setDie2] = useState(1);
  const [rolling, setRolling] = useState(false);
  const [sum, setSum] = useState(2);

  const roll = () => {
    setRolling(true);
    setTimeout(() => {
      const newDie1 = Math.floor(Math.random() * 6) + 1;
      const newDie2 = Math.floor(Math.random() * 6) + 1;
      setDie1(newDie1);
      setDie2(newDie2);
      setSum(newDie1 + newDie2);
      setRolling(false);
    }, 1000);
  };

  return (
    <div className="roll-dice">
      <h1>🎲 Dice Roller</h1>
      <div className="dice-container">
        <Die num={die1} rolling={rolling} />
        <Die num={die2} rolling={rolling} />
      </div>
      <p className="sum-text">Total: {sum}</p>
      <button onClick={roll} disabled={rolling}>
        {rolling ? "Rolling..." : "Roll Dice!"}
      </button>
    </div>
  );
}

export default RollDice;
