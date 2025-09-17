import React, { useState } from "react";
import { CircularProgressbar, buildStyles } from "react-circular-progressbar";
import "react-circular-progressbar/dist/styles.css";
import './FinanceApp.css';

function FDCalculator() {
  const [principal, setPrincipal] = useState('');
  const [rate, setRate] = useState(5);
  const [years, setYears] = useState('');
  const [frequency, setFrequency] = useState('1');
  const [maturityAmount, setMaturityAmount] = useState(null);

  const calculateFD = () => {
    const P = parseFloat(principal);
    const R = parseFloat(rate) / 100;
    const T = parseFloat(years);
    const N = parseInt(frequency);

    if (!P || !R || !T || isNaN(P) || isNaN(R) || isNaN(T)) {
      setMaturityAmount("Please enter valid numbers.");
      return;
    }

    const A = P * Math.pow((1 + R / N), N * T);
    setMaturityAmount(A.toFixed(2));
  };

  return (
    <div className="calculator-box">
      <h2>🏦 FD Calculator</h2>
      <div className="sip-layout">
        <div className="sliders-section">
          <div className="input-group">
            <label>Principal Amount (₹)</label>
            <input
              type="number"
              value={principal}
              onChange={(e) => setPrincipal(e.target.value)}
              placeholder="e.g. 100000"
            />
          </div>

          <div className="input-group">
            <label>Annual Interest Rate: {rate}%</label>
            <input
              type="range"
              min="1"
              max="15"
              step="0.1"
              value={rate}
              onChange={(e) => setRate(e.target.value)}
            />
          </div>

          <div style={{ width: 100, marginTop: "10px" }}>
            <CircularProgressbar
              value={rate}
              maxValue={15}
              text={`${rate}%`}
              styles={buildStyles({
                pathColor: "#28a745",
                textColor: "#28a745",
                trailColor: "#eee",
              })}
            />
          </div>

          <div className="input-group">
            <label>Time (Years):</label>
            <input
              type="number"
              value={years}
              onChange={(e) => setYears(e.target.value)}
              placeholder="e.g. 5"
            />
          </div>

          <div className="input-group">
            <label>Compounding Frequency:</label>
            <select
              value={frequency}
              onChange={(e) => setFrequency(e.target.value)}
            >
              <option value="1">Yearly</option>
              <option value="2">Half-Yearly</option>
              <option value="4">Quarterly</option>
            </select>
          </div>

          <button onClick={calculateFD}>Calculate</button>

          {maturityAmount && (
            <div className="result">
              {isNaN(maturityAmount) ? (
                <h3 style={{ color: "red" }}>{maturityAmount}</h3>
              ) : (
                <h3>Maturity Amount: ₹{Number(maturityAmount).toLocaleString()}</h3>
              )}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

export default FDCalculator;