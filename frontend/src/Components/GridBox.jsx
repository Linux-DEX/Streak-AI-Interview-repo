import { useEffect, useState } from "react";
import "./GridBox.css";

const GridBox = () => {
  const [startSelected, setStartSelected] = useState(null);
  const [endSelected, setEndSelected] = useState(null);

  const height = window.innerHeight;
  const width = window.innerWidth;

  const unitHeight = height / 20;
  const unitWidth = width / 20;

  // useEffect(() => {
  //   console.log("unitWidth", unitWidth, "unitHeight", unitHeight);
  // }, []);

  const arr = [...Array(400).keys()].map((i) => i + 1);

  const handleClick = (e) => {
    const x_axis = e.clientX;
    const y_axis = e.clientY;

    const selectedX = Math.ceil(x_axis / unitWidth);
    const selectedY = Math.ceil(y_axis / unitHeight);

    if (startSelected == null) {
      setStartSelected((selectedY - 1) * 20 + selectedX);
    }

    if (startSelected != null && endSelected == null) {
      setEndSelected((selectedY - 1) * 20 + selectedX);
    }

    if (startSelected != null && endSelected != null) {
      setEndSelected(null);
      setStartSelected(null);

    }
  };

  return (
    <>
      {arr.map((val) => (
        <div
          onClick={handleClick}
          className={`grid-box ${(val == startSelected || val == endSelected) ? "selected" : ""}`}
        >
          {val}
        </div>
      ))}
    </>
  );
};

export default GridBox;
