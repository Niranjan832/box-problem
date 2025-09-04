import React, { useState } from "react";

function BallGame() {
  const [initial, setInitial] = useState("");
  const [boxes, setBoxes] = useState({ A: 0, B: 0, C: 0, D: 0 });

  const initializeBoxes = () => {
    const num = parseInt(initial);
    if (isNaN(num) || num <= 0) {
      alert("Please enter a positive number.");
      return;
    }
    setBoxes({
      A: num,
      B: num * 2,
      C: num * 4,
      D: num * 8,
    });
  };

  // Choice 1: Double each box
  const choice1 = () => {
    setBoxes({
      A: boxes.A * 2,
      B: boxes.B * 2,
      C: boxes.C * 2,
      D: boxes.D * 2,
    });
  };

  // Choice 2: Consecutive boxes empty -> push into D
  const choice2 = () => {
    let newA = 0;
    let newB = 0;
    let newC = 0;
    let newD = boxes.D + boxes.A + boxes.B + boxes.C;

    setBoxes({ A: newA, B: newB, C: newC, D: newD });
  };

  // Choice 3: Odd boxes -> move into even boxes
  const choice3 = () => {
    let newB = boxes.B + boxes.A;
    let newD = boxes.D + boxes.C;
    let newA = 0;
    let newC = 0;

    setBoxes({ A: newA, B: newB, C: newC, D: newD });
  };

  return (
    <div style={{ textAlign: "center", marginTop: "30px" }}>
      <h2>🎮 Ball Box Game</h2>

      <input
        type="number"
        value={initial}
        onChange={(e) => setInitial(e.target.value)}
        placeholder="Enter initial value"
      />
      <button onClick={initializeBoxes} style={{ marginLeft: "10px" }}>
        Initialize
      </button>

      <div style={{ marginTop: "20px" }}>
        <h3>Box Status</h3>
        <p>🟣 A (Violet): {boxes.A}</p>
        <p>🟠 B (Orange): {boxes.B}</p>
        <p>🟢 C (Green): {boxes.C}</p>
        <p>⚪ D (White): {boxes.D}</p>
      </div>

      <div style={{ marginTop: "20px" }}>
        <button onClick={choice1}>Choice 1: Double Balls</button>
        <button onClick={choice2} style={{ marginLeft: "10px" }}>
          Choice 2: Move Consecutive to D
        </button>
        <button onClick={choice3} style={{ marginLeft: "10px" }}>
          Choice 3: Odd → Even
        </button>
      </div>
    </div>
  );
}

export default BallGame;
