import { useState } from "react";

function ColorChanger() {
  const [color, setColor] = useState("white");

  function changeColor() {
    const colors = ["red", "green", "blue", "yellow", "orange", "pink"];
    const randomIndex = Math.floor(Math.random() * colors.length);
    setColor(colors[randomIndex]);
  }

  return (
    <div
      style={{
        backgroundColor: color,
        height: "200px",
        width: "300px",
        padding: "20px",
        textAlign: "center",
      }}
    >
      <h2>{color}</h2>
      <button onClick={changeColor}>Change Color</button>
    </div>
  );
}

export default ColorChanger;