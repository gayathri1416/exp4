# Ex04 Simple Calculator - React Project
## Date:05-12-2026
## Name : GAYATHRI C
## Reg No : 212225040092

## AIM
To  develop a Simple Calculator using React.js with clean and responsive design, ensuring a smooth user experience across different screen sizes.

## ALGORITHM
### STEP 1
Create a React App.

### STEP 2
Open a terminal and run:
  <ul><li>npx create-react-app simple-calculator</li>
  <li>cd simple-calculator</li>
  <li>npm start</li></ul>

### STEP 3
Inside the src/ folder, create a new file Calculator.js and define the basic structure.

### STEP 4
Plan the UI: Display screen, number buttons (0-9), operators (+, -, *, /), clear (C), and equal (=).

### STEP 5
Create a new file Calculator.css in src/ and add the styling.

### STEP 6
Open src/App.js and modify it.

### STEP 7
Start the development server.
  npm start

### STEP 8
Open http://localhost:3000/ in the browser.

### STEP 9
Test the calculator by entering numbers and operations.

### STEP 10
Fix styling issues and refine content placement.

### STEP 11
Deploy the website.

### STEP 12
Upload to GitHub Pages for free hosting.

## PROGRAM
```
Calculator.jsx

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

Calculator.css


@import url('https://fonts.googleapis.com/css2?family=Orbitron:wght@400;500;600;700;800&family=Inter:wght@400;500;600;700&display=swap');

* {
    margin: 0;
    padding: 0;
    box-sizing: border-box;
}

body {
    font-family: 'Inter', sans-serif;
}

/* MAIN BACKGROUND */

.app {
    min-height: 100vh;
    display: flex;
    justify-content: center;
    align-items: center;
    overflow: hidden;
    position: relative;
    background:
        radial-gradient(circle at 20% 20%, #20205a, transparent 40%),
        radial-gradient(circle at 80% 80%, #143f58, transparent 40%),
        #080b18;
    perspective: 1200px;
    padding: 30px 15px;
}

/* ANIMATED BACKGROUND */

.ambient {
    position: absolute;
    width: 300px;
    height: 300px;
    border-radius: 50%;
    filter: blur(90px);
    opacity: 0.5;
    animation: float 7s ease-in-out infinite alternate;
    pointer-events: none;
}

.ambient-one {
    background: #7c3aed;
    top: 10%;
    left: 15%;
}

.ambient-two {
    background: #06b6d4;
    bottom: 10%;
    right: 15%;
    animation-delay: 2s;
}

.ambient-three {
    background: #ec4899;
    top: 50%;
    left: 45%;
    width: 180px;
    height: 180px;
    animation-delay: 3s;
}

@keyframes float {
    from {
        transform: translate(0, 0);
    }

    to {
        transform: translate(50px, -40px);
    }
}

/* CALCULATOR BODY */

.calculator {
    width: 350px;
    padding: 25px;
    position: relative;
    z-index: 2;
    border-radius: 28px;

    background: linear-gradient(
        145deg,
        rgba(38, 48, 78, 0.95),
        rgba(12, 17, 37, 0.97)
    );

    border: 1px solid rgba(255, 255, 255, 0.18);

    box-shadow:
        0 30px 70px rgba(0, 0, 0, 0.65),
        inset 2px 2px 8px rgba(255, 255, 255, 0.12),
        inset -3px -3px 10px rgba(0, 0, 0, 0.5);

    transform-style: preserve-3d;

    animation:
        appear 1s ease,
        levitate 5s ease-in-out infinite;
}

@keyframes appear {
    from {
        opacity: 0;
        transform: rotateX(15deg) translateY(60px) scale(0.85);
    }

    to {
        opacity: 1;
        transform: rotateX(0) translateY(0) scale(1);
    }
}

@keyframes levitate {
    0%, 100% {
        translate: 0 0;
    }

    50% {
        translate: 0 -8px;
    }
}

/* TOP BAR */

.top-bar {
    display: flex;
    justify-content: space-between;
    align-items: center;
    margin-bottom: 25px;
}

.brand {
    display: flex;
    align-items: center;
    gap: 9px;
    color: white;
    font-family: 'Orbitron', sans-serif;
    font-size: 19px;
    font-weight: 800;
    letter-spacing: 3px;
}

.brand-icon {
    color: #38e8ff;
    font-size: 25px;
    text-shadow: 0 0 15px #38e8ff;
}

.status {
    color: #5cf5bb;
    font-size: 10px;
    letter-spacing: 1px;
}

/* DISPLAY SCREEN */

.screen {
    min-height: 125px;
    padding: 18px;
    margin-bottom: 23px;
    border-radius: 17px;

    background: linear-gradient(
        145deg,
        #070d1c,
        #131d32
    );

    border: 1px solid rgba(56, 232, 255, 0.2);

    box-shadow:
        inset 0 5px 15px rgba(0, 0, 0, 0.7),
        0 0 18px rgba(56, 232, 255, 0.08);

    text-align: right;
}

.screen-label {
    color: #7186a8;
    font-size: 10px;
    letter-spacing: 3px;
}

.previous {
    height: 22px;
    color: #7c91ac;
    font-size: 13px;
    margin-top: 8px;
}

.current {
    color: #55eaff;
    font-family: 'Orbitron', sans-serif;
    font-size: clamp(25px, 7vw, 32px);
    font-weight: 700;
    overflow-x: auto;
    white-space: nowrap;

    text-shadow:
        0 0 15px rgba(56, 232, 255, 0.65);

    animation: glow 1.5s ease-in-out infinite alternate;
}

@keyframes glow {
    from {
        text-shadow: 0 0 5px #38e8ff;
    }

    to {
        text-shadow:
            0 0 18px #38e8ff,
            0 0 30px #168cff;
    }
}

/* BUTTON GRID */

.keypad {
    display: grid;
    grid-template-columns: repeat(4, 1fr);
    gap: 13px;
}

.key {
    height: 58px;
    border: 1px solid rgba(255, 255, 255, 0.1);
    border-radius: 15px;

    color: #eaf4ff;
    font-size: 18px;
    font-weight: 600;

    cursor: pointer;

    background: linear-gradient(
        145deg,
        #293652,
        #151e33
    );

    box-shadow:
        5px 6px 10px rgba(0, 0, 0, 0.45),
        -2px -2px 7px rgba(255, 255, 255, 0.06),
        inset 1px 1px 2px rgba(255, 255, 255, 0.1);

    transition:
        transform 0.2s ease,
        box-shadow 0.2s ease,
        background 0.2s ease;

    transform: translateZ(10px);
}

.key:hover {
    transform: translateY(-5px) translateZ(18px);

    box-shadow:
        0 10px 20px rgba(56, 232, 255, 0.2),
        inset 1px 1px 5px rgba(255, 255, 255, 0.2);

    border-color: rgba(56, 232, 255, 0.5);
}

.key:active {
    transform: translateY(3px) scale(0.94);

    box-shadow:
        inset 3px 3px 8px rgba(0, 0, 0, 0.5);
}

/* SPECIAL BUTTONS */

.utility {
    background: linear-gradient(
        145deg,
        #515b78,
        #303950
    );

    color: #b7d3ff;
}

.operator {
    color: #40eaff;

    background: linear-gradient(
        145deg,
        #124c65,
        #102b47
    );

    font-size: 23px;

    box-shadow:
        0 4px 12px rgba(0, 195, 255, 0.13);
}

.equal {
    background: linear-gradient(
        145deg,
        #a855f7,
        #5b21b6
    );

    color: white;
    font-size: 24px;

    box-shadow:
        0 0 15px rgba(168, 85, 247, 0.4),
        0 5px 12px rgba(0, 0, 0, 0.4);
}

.equal:hover {
    background: linear-gradient(
        145deg,
        #d18bff,
        #8b5cf6
    );

    box-shadow:
        0 0 25px rgba(168, 85, 247, 0.7);
}

/* FOOTER */

.footer {
    display: flex;
    justify-content: space-between;
    margin-top: 23px;

    color: #647794;
    font-size: 9px;
    letter-spacing: 1.5px;
}

/* RESPONSIVE DESIGN */

@media (max-width: 400px) {
    .calculator {
        width: 100%;
        max-width: 350px;
        padding: 20px;
    }

    .keypad {
        gap: 10px;
    }

    .key {
        height: 54px;
    }
}

/* ACCESSIBILITY */

@media (prefers-reduced-motion: reduce) {
    *,
    *::before,
    *::after {
        animation-duration: 0.01ms !important;
        animation-iteration-count: 1 !important;
        transition-duration: 0.01ms !important;
    }
}


```


## OUTPUT
![alt text](<React_Calci-main/Screenshot 2026-12-05 133408.png>)

![alt text](<React_Calci-main/Screenshot 2026-12-05 133426.png>)
![alt text](<React_Calci-main/Screenshot 2026-12-05 133440.png>)
## RESULT
The program for developing a simple calculator in React.js is executed successfully.
