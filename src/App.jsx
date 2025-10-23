import React, { useState } from "react";
import "./App.css";


function Display({ value }) {
  return <input className="display" type="text" value={value} disabled />;
}


function Button({ label, onClick }) {
  return (
    <button onClick={() => onClick(label)}>
      {label}
    </button>
  );
}


export default function App() {
  const [display, setDisplay] = useState("10 Things That Require Zero Talent");

  
  const handleClick = (label) => {
    switch (label) {
      case "1":
        setDisplay("1 - Being On Time");
        break;
      case "2":
        setDisplay("2 - Making An Effort");
        break;
      case "3":
        setDisplay("3 - Being High Energy");
        break;
      case "4":
        setDisplay("4 - Having A Positive Attitude");
        break;
      case "5":
        setDisplay("5 - Being Passionate");
        break;
      case "6":
        setDisplay("6 - Using Good Body Language");
        break;
      case "7":
        setDisplay("7 - Being Coachable");
        break;
      case "8":
        setDisplay("8 - Doing A Little Extra");
        break;
      case "9":
        setDisplay("9 - Being Prepared");
        break;
      case "0":
        setDisplay("0 - Having A Strong Work Ethic");
        break;
      case "NAME":
        setDisplay("RICHARD KEN MAGAT - IT3A");
        break;
      case "SUBJ":
        setDisplay("C-PCIT9");
        break;
      default:
        setDisplay("10 Things That Require Zero Talent");
        break;
    }
  };

  return (
    <div className="container">
      <div className="calculator">
        <h1 className="header">RICHARD KEN MAGAT - IT3A</h1>
        <Display value={display} />

        <div className="buttons">
          <Button label="7" onClick={handleClick} />
          <Button label="8" onClick={handleClick} />
          <Button label="9" onClick={handleClick} />

          <Button label="4" onClick={handleClick} />
          <Button label="5" onClick={handleClick} />
          <Button label="6" onClick={handleClick} />

          <Button label="1" onClick={handleClick} />
          <Button label="2" onClick={handleClick} />
          <Button label="3" onClick={handleClick} />

          <Button label="NAME" onClick={handleClick} />
          <Button label="0" onClick={handleClick} />
          <Button label="SUBJ" onClick={handleClick} />
        </div>
      </div>
    </div>
  );
}
