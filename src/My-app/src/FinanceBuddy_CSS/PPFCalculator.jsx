import React, { useState } from "react";
import { CircularProgressbar, buildStyles } from 'react-circular-progressbar';
import 'react-circular-progressbar/dist/styles.css';
import './FinanceApp.css';

function PPFCalculator() {
  const [yearlyInvestment, setYearlyInvestment] = useState('');
  const [years, setYears] = useState('');
  const [maturityAmount, setMaturityAmount] = useState(null);

  const calculatePPF = () => {
    const P = parseFloat(yearlyInvestment);
    const N = parseFloat(years);
    const R = 7.1 / 100;

    if (isNaN(P) || isNaN(N) || P <= 0 || N <= 0) {
      setMaturityAmount("Please Enter Valid Number");
      return;
    }

    const A = P * (((Math.pow(1 + R, N)) - 1) / R);
    setMaturityAmount(A.toFixed(2));
  };

  return (
    <div className="calculator-box">
      <h2>🏦 PPF Calculator</h2>
      <div className="sip-layout">
        <div className="sliders-section">
          <div className="input-group">
            <label>Yearly Investment (₹):</label>
            <input type="number"value={yearlyInvestment} onChange={(e) => setYearlyInvestment(e.target.value)} placeholder="e.g. 50000"
            />
          </div>

          <div className="input-group">
            <label>Number of Years: {years}</label>
            <input
              type="range"
              min="1"
              max="25"
              value={years}
              onChange={(e) => setYears(e.target.value)}
            />
          </div>

          <button onClick={calculatePPF}>Calculate</button>

          {maturityAmount && (
            <div className="result">
              <h3>
                {isNaN(maturityAmount)
                  ? maturityAmount
                  : "Maturity Amount: ₹" + Number(maturityAmount).toLocaleString()}
              </h3>
            </div>
          )}
        </div>

        <div className="circular-bar">
          <CircularProgressbar
            value={parseFloat(years)}
            maxValue={25}
            text={`${years} yrs`}
            styles={buildStyles({
              pathColor: "#007bff",
              textColor: "#007bff",
              trailColor: "#eee",
            })}
          />
        </div>
      </div>
    </div>
  );
}

export default PPFCalculator;