import { useState } from 'react';
import './Calculator.css';

export default function Calculator() {
  const [display, setDisplay] = useState('0');
  const [previousValue, setPreviousValue] = useState(null);
  const [operation, setOperation] = useState(null);
  const [newNumber, setNewNumber] = useState(true);
  const [memory, setMemory] = useState(0);

  const handleNumber = (num) => {
    if (newNumber) {
      setDisplay(String(num));
      setNewNumber(false);
    } else {
      setDisplay(display === '0' ? String(num) : display + num);
    }
  };

  const handleDecimal = () => {
    if (newNumber) {
      setDisplay('0.');
      setNewNumber(false);
    } else if (!display.includes('.')) {
      setDisplay(display + '.');
    }
  };

  const handleOperation = (op) => {
    const currentValue = parseFloat(display);

    if (previousValue === null) {
      setPreviousValue(currentValue);
    } else if (operation) {
      const result = calculate(previousValue, currentValue, operation);
      setDisplay(String(result));
      setPreviousValue(result);
    }

    setOperation(op);
    setNewNumber(true);
  };

  const calculate = (prev, current, op) => {
    switch (op) {
      case '+':
        return prev + current;
      case '−':
        return prev - current;
      case '×':
        return prev * current;
      case '÷':
        return prev / current;
      default:
        return current;
    }
  };

  const handleEquals = () => {
    if (operation && previousValue !== null) {
      const currentValue = parseFloat(display);
      const result = calculate(previousValue, currentValue, operation);
      setDisplay(String(result));
      setPreviousValue(null);
      setOperation(null);
      setNewNumber(true);
    }
  };

  const handleClear = () => {
    setDisplay('0');
    setPreviousValue(null);
    setOperation(null);
    setNewNumber(true);
  };

  const handleCE = () => {
    setDisplay('0');
    setNewNumber(true);
  };

  const handlePercent = () => {
    const value = parseFloat(display);
    setDisplay(String(value / 100));
    setNewNumber(true);
  };

  const handleMC = () => {
    setMemory(0);
  };

  const handleMR = () => {
    setDisplay(String(memory));
    setNewNumber(true);
  };

  const handleMPlus = () => {
    setMemory(memory + parseFloat(display));
    setNewNumber(true);
  };

  const handleMMinus = () => {
    setMemory(memory - parseFloat(display));
    setNewNumber(true);
  };

  const handleMS = () => {
    setMemory(parseFloat(display));
    setNewNumber(true);
  };

  return (
    <div className="calculator">
      <div className="display">{display}</div>

      <div className="buttons">
        <button className="btn memory" onClick={handleMC}>MC</button>
        <button className="btn memory" onClick={handleMR}>MR</button>
        <button className="btn memory" onClick={handleMPlus}>M+</button>
        <button className="btn memory" onClick={handleMMinus}>M−</button>
        <button className="btn memory" onClick={handleMS}>MS</button>
        <button className="btn memory">M›</button>

        <button className="btn" onClick={handlePercent}>%</button>
        <button className="btn" onClick={handleCE}>CE</button>
        <button className="btn" onClick={handleClear}>C</button>
        <button className="btn">⊗</button>

        <button className="btn" onClick={() => handleNumber(7)}>7</button>
        <button className="btn" onClick={() => handleNumber(8)}>8</button>
        <button className="btn" onClick={() => handleNumber(9)}>9</button>
        <button className="btn operator" onClick={() => handleOperation('×')}>×</button>

        <button className="btn" onClick={() => handleNumber(4)}>4</button>
        <button className="btn" onClick={() => handleNumber(5)}>5</button>
        <button className="btn" onClick={() => handleNumber(6)}>6</button>
        <button className="btn operator" onClick={() => handleOperation('−')}>−</button>

        <button className="btn" onClick={() => handleNumber(1)}>1</button>
        <button className="btn" onClick={() => handleNumber(2)}>2</button>
        <button className="btn" onClick={() => handleNumber(3)}>3</button>
        <button className="btn operator" onClick={() => handleOperation('+')}>+</button>

        <button className="btn" onClick={() => handleNumber(0)}>0</button>
        <button className="btn" onClick={handleDecimal}>.</button>
        <button className="btn equals" onClick={handleEquals}>=</button>
      </div>
    </div>
  );
}
