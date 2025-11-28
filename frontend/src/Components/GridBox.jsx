import { useState, useEffect } from "react";
import "./GridBox.css";

const GridBox = () => {
  const [startSelected, setStartSelected] = useState(null);
  const [endSelected, setEndSelected] = useState(null);
  const [startCoordinate, setStartCoordinate] = useState(null);
  const [endCoordinate, setEndCoordinate] = useState(null);
  const [path, setPath] = useState([]);

  const GRID_SIZE = 20;
  const CELL_COUNT = GRID_SIZE * GRID_SIZE;

  const arr = [...Array(CELL_COUNT).keys()];

  const handleClick = (row, col, id) => {
    if (!startSelected) {
      setStartSelected(id);
      setStartCoordinate({ x: row, y: col });
      return;
    }

    if (!endSelected) {
      setEndSelected(id);
      setEndCoordinate({ x: row, y: col });
      return;
    }

    // Reset
    setStartSelected(null);
    setEndSelected(null);
    setStartCoordinate(null);
    setEndCoordinate(null);
    setPath([]);
  };

  const sendCoordinates = async () => {
    const res = await fetch("http://localhost:8080/find-path", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        start: startCoordinate,
        end: endCoordinate,
      }),
    });

    const data = await res.json();
    console.log("Shortest path: ", data.shortest_path);

    const pathIds = data.shortest_path.map((pt) => {
      return (pt.x - 1) * GRID_SIZE + pt.y;
    });

    setPath(pathIds);
  };

  useEffect(() => {
    if (startCoordinate && endCoordinate) {
      sendCoordinates();
    }
  }, [startCoordinate, endCoordinate]);

  return (
    <>
      {arr.map((index) => {
        const row = Math.floor(index / GRID_SIZE) + 1;
        const col = (index % GRID_SIZE) + 1;
        const id = index + 1;

        return (
          <div
            key={id}
            onClick={() => handleClick(row, col, id)}
            className={`grid-box 
              ${id === startSelected ? "start" : ""} 
              ${id === endSelected ? "end" : ""} 
              ${path.includes(id) ? "path" : ""}
            `}
          >
            {id}
          </div>
        );
      })}
    </>
  );
};

export default GridBox;
