import React, { useEffect, useState } from "react";
import "./App.css";

function App() {
  const [input, setInput] = useState("");

  const handleClick = (value) => {
    setInput((prev) => prev + value);
  };

  const handleClear = () => {
    setInput("");
  };

  const handleDelete = () => {
    setInput((prev) => prev.slice(0, -1));
  };

  const handleEqual = () => {
    try {
      const result = eval(input);
      setInput(result.toString());
    } catch {
      setInput("Error");
    }
  };

  useEffect(() => {
    const handleKeyDown = (e) => {
      const { key } = e;

      if ((key >= "0" && key <= "9") || "+-*/.".includes(key)) {
        handleClick(key);
      } else if (key === "Enter" || key === "=") {
        e.preventDefault();
        handleEqual();
      } else if (key === "Backspace") {
        handleDelete();
      } else if (key === "Escape") {
        handleClear();
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, []);

  return (
    <div className="calculator-container">
      <div className="calculator">
        <div className={`display ${input === "Error" ? "error" : ""}`}>
          {input || "0"}
        </div>
        <div className="buttons">
          <button className="btn action" onClick={handleClear}>AC</button>
          <button className="btn action" onClick={handleDelete}>DEL</button>
          <button className="btn operator" onClick={() => handleClick("/")}>/</button>
          <button className="btn operator" onClick={() => handleClick("*")}>x</button>

          <button className="btn" onClick={() => handleClick("7")}>7</button>
          <button className="btn" onClick={() => handleClick("8")}>8</button>
          <button className="btn" onClick={() => handleClick("9")}>9</button>
          <button className="btn operator" onClick={() => handleClick("-")}>-</button>

          <button className="btn" onClick={() => handleClick("4")}>4</button>
          <button className="btn" onClick={() => handleClick("5")}>5</button>
          <button className="btn" onClick={() => handleClick("6")}>6</button>
          <button className="btn operator" onClick={() => handleClick("+")}>+</button>

          <button className="btn" onClick={() => handleClick("1")}>1</button>
          <button className="btn" onClick={() => handleClick("2")}>2</button>
          <button className="btn" onClick={() => handleClick("3")}>3</button>
          <button className="btn equal" onClick={handleEqual}>=</button>

          <button className="btn zero" onClick={() => handleClick("0")}>0</button>
          <button className="btn" onClick={() => handleClick(".")}>.</button>
        </div>
      </div>
    </div>
  );
}

export default App;
