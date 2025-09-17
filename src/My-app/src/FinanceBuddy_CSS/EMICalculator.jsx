import React, { useState } from "react";
import { CircularProgressbar, buildStyles } from "react-circular-progressbar";
import "react-circular-progressbar/dist/styles.css";
import './FinanceApp.css';

function EMICalculator() {
  const [loanAmount, setLoanAmount] = useState(500000);
  const [interestRate, setInterestRate] = useState(9.5);
  const [tenureYears, setTenureYears] = useState(5);
  const [emi, setEmi] = useState(null);

  const calculateEMI = () => {
    const P = parseFloat(loanAmount);
    const R = parseFloat(interestRate) / 12 / 100;
    const N = parseFloat(tenureYears) * 12;

    if (!P || !R || !N || isNaN(P) || isNaN(R) || isNaN(N)) {
      setEmi("Please enter valid numbers.");
      return;
    }

    const emiValue = (P * R * Math.pow(1 + R, N)) / (Math.pow(1 + R, N) - 1);
    setEmi(emiValue.toFixed(2));
  };

  return (
    <div className="calculator-box">
      <h2>📉 EMI Calculator</h2>
      <div className="sip-layout">
        <div className="sliders-section">

          <div className="input-group">
            <label>Loan Amount: ₹{loanAmount}</label>
            <input
              type="range"
              min="10000"
              max="1000000"
              step="10000"
              value={loanAmount}
              onChange={(e) => setLoanAmount(e.target.value)}
            />
          </div>

          <div className="input-group">
            <label>Annual Interest Rate: {interestRate}%</label>
            <input
              type="range"
              min="1"
              max="20"
              step="0.1"
              value={interestRate}
              onChange={(e) => setInterestRate(e.target.value)}
            />
          </div>

          <div style={{ width: 100, marginTop: "10px" }}>
            <CircularProgressbar
              value={interestRate}
              maxValue={20}
              text={`${interestRate}%`}
              styles={buildStyles({
                pathColor: "#dc3545",
                textColor: "#dc3545",
                trailColor: "#eee",
              })}
            />
          </div>

          <div className="input-group">
            <label>Loan Tenure: {tenureYears} years</label>
            <input
              type="range"
              min="1"
              max="30"
              value={tenureYears}
              onChange={(e) => setTenureYears(e.target.value)}
            />
          </div>

          <button onClick={calculateEMI}>Calculate EMI</button>

          {emi && (
            <div className="result">
              {isNaN(emi) ? (
                <h3 style={{ color: "red" }}>{emi}</h3>
              ) : (
                <h3>Monthly EMI: ₹{Number(emi).toLocaleString()}</h3>
              )}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

export default EMICalculator;