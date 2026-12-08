
import React, { useState } from "react";
import "./Calculator.css";

function Calculator() {
  const [display, setDisplay] = useState("0");
  const [expression, setExpression] = useState("");

  const handleClick = (value) => {
    if (display === "Error") {
      setDisplay(value);
      return;
    }

    if (display === "0") {
      setDisplay(value);
    } else {
      setDisplay((prev) => prev + value);
    }
  };

  const clear = () => {
    setDisplay("0");
    setExpression("");
  };

  const removeLast = () => {
    setDisplay((prev) =>
      prev.length > 1 ? prev.slice(0, -1) : "0"
    );
  };

  const calculate = () => {
    try {
      const exp = display
        .replace(/×/g, "*")
        .replace(/÷/g, "/")
        .replace(/−/g, "-");

      if (!/^[0-9+\-*/.%() ]+$/.test(exp)) {
        throw new Error("Invalid expression");
      }

      const result = Function(
        '"use strict"; return (' + exp + ')'
      )();

      if (!Number.isFinite(result)) {
        throw new Error("Invalid result");
      }

      setExpression(display + " =");
      setDisplay(String(Number(result.toFixed(8))));
    } catch {
      setDisplay("Error");
      setExpression("");
    }
  };

  const buttons = [
    { label: "AC", type: "utility", action: clear },
    { label: "DEL", type: "utility", action: removeLast },
    { label: "%", type: "operator" },
    { label: "÷", type: "operator" },

    { label: "7", type: "number" },
    { label: "8", type: "number" },
    { label: "9", type: "number" },
    { label: "×", type: "operator" },

    { label: "4", type: "number" },
    { label: "5", type: "number" },
    { label: "6", type: "number" },
    { label: "−", type: "operator" },

    { label: "1", type: "number" },
    { label: "2", type: "number" },
    { label: "3", type: "number" },
    { label: "+", type: "operator" },

    { label: "00", type: "number" },
    { label: "0", type: "number" },
    { label: ".", type: "number" },
    { label: "=", type: "equal", action: calculate }
  ];

  const handleButton = (btn) => {
    if (btn.action) {
      btn.action();
      return;
    }

    setExpression("");

    const value = btn.label;
    handleClick(value);
  };

  return (
    <main className="app">

      <div className="ambient ambient-one"></div>
      <div className="ambient ambient-two"></div>
      <div className="ambient ambient-three"></div>

      <section className="calculator">

        <div className="top-bar">
          <div className="brand">
            <span className="brand-icon">✦</span>
            <span>CALCI</span>
          </div>

          <span className="status">● ONLINE</span>
        </div>

        <div className="screen">
          <p className="screen-label">DISPLAY</p>

          <div className="previous">
            {expression || " "}
          </div>

          <div className="current" key={display}>
            {display}
          </div>
        </div>

        <div className="keypad">
          {buttons.map((btn, index) => (
            <button
              key={index}
              className={`key ${btn.type}`}
              onClick={() => handleButton(btn)}
            >
              {btn.label}
            </button>
          ))}
        </div>

        <div className="footer">
          <span>PRECISION IN EVERY CLICK</span>
          <span>V 1.0</span>
        </div>

      </section>
    </main>
  );
}

export default Calculator;
