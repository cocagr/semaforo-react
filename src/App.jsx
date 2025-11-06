import { useState } from "react";
import "./styles/App.css";

const TrafficLight = () => {
  const [color, setColor] = useState("red");

  return (
    <div className="traffic-container">
      <div className="traffic-top"></div>

      <div className="traffic-body">
        <div
          className={`light red ${color === "red" ? "active" : ""}`}
          onClick={() => setColor("red")}
        ></div>

        <div
          className={`light yellow ${color === "yellow" ? "active" : ""}`}
          onClick={() => setColor("yellow")}
        ></div>

        <div
          className={`light green ${color === "green" ? "active" : ""}`}
          onClick={() => setColor("green")}
        ></div>
      </div>
    </div>
  );
};

export default TrafficLight;
