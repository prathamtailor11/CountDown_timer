import { useState, useEffect } from "react";
import "./App.css";

export default function App() {
  const [count, setCount] = useState(0);
  const [inputValue, setInputValue] = useState("");
  const [isRunning, setIsRunning] = useState(false);

  useEffect(() => {
    if (count === 0 || !isRunning) return;

    const interval = setInterval(() => {
      setCount((prev) => prev - 1);
    }, 1000);

    return () => clearInterval(interval);
  }, [count, isRunning]);

  const handleSetTimer = () => {
    const time = parseInt(inputValue);
    if (time > 0) {
      setCount(time);
      setInputValue("");
      setIsRunning(true);
    }
  };

  const handlePause = () => {
    setIsRunning(false);
  };

  const handleResume = () => {
    if (count > 0) {
      setIsRunning(true);
    }
  };

  const handleReset = () => {
    setCount(0);
    setInputValue("");
    setIsRunning(false);
  };

  const handleKeyPress = (e) => {
    if (e.key === "Enter") {
      handleSetTimer();
    }
  };

  const minutes = Math.floor(count / 60);
  const seconds = count % 60;
  const displayTime = `${String(minutes).padStart(2, "0")}:${String(seconds).padStart(2, "0")}`;

  return (
    <div className="app-container">
      <div className="timer-card">
        <h1 className="timer-title">Countdown Timer</h1>
        
        <div className="timer-display">
          <span className="timer-number">{displayTime}</span>
        </div>

        <div className="input-group">
          <input
            type="number"
            value={inputValue}
            onChange={(e) => setInputValue(e.target.value)}
            onKeyPress={handleKeyPress}
            placeholder="Enter seconds"
            min="1"
            className="timer-input"
            disabled={isRunning}
          />
          <button
            onClick={handleSetTimer}
            className="btn btn-primary"
            disabled={isRunning}
          >
            Set Timer
          </button>
        </div>

        <div className="controls">
          {!isRunning && count > 0 ? (
            <button onClick={handleResume} className="btn btn-success">
              Resume
            </button>
          ) : (
            <button
              onClick={handlePause}
              className="btn btn-warning"
              disabled={!isRunning}
            >
              Pause
            </button>
          )}
          <button onClick={handleReset} className="btn btn-danger">
            Reset
          </button>
        </div>

        {count === 0 && !isRunning && inputValue === "" && (
          <p className="status-text">Enter a time and click "Set Timer"</p>
        )}
      </div>
    </div>
  );
}
