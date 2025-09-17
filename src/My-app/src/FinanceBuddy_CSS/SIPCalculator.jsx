import React, { useState } from 'react';
import { CircularProgressbar, buildStyles } from 'react-circular-progressbar';
import 'react-circular-progressbar/dist/styles.css';
import './FinanceApp.css';

function SIPCalculator() {
  const [monthlyInvestment, setMonthlyInvestment] = useState(2000);
  const [annualRate, setAnnualRate] = useState(12);
  const [years, setYears] = useState(10);
  const [maturityAmount, setMaturityAmount] = useState(null);
  const [totalInvested, setTotalInvested] = useState(null);
  const [totalReturn, setTotalReturn] = useState(null);

  const calculateSIP = () => {
    const P = parseFloat(monthlyInvestment);
    const r = parseFloat(annualRate) / 12 / 100;
    const n = parseFloat(years) * 12;

    if (!P || !r || !n || isNaN(P) || isNaN(r) || isNaN(n)) {
      setMaturityAmount("Please enter valid numbers.");
      setTotalInvested(null);
      setTotalReturn(null);
      return;
    }

    const FV = P * (((Math.pow(1 + r, n)) - 1) * (1 + r)) / r;
    const invested = P * n;
    const returns = FV - invested;

    setMaturityAmount(FV.toFixed(2));
    setTotalInvested(invested.toFixed(2));
    setTotalReturn(returns.toFixed(2));
  };

  // Combined progress value out of 100
  const progressValue = ((annualRate / 30) * 50) + ((years / 40) * 50);

  return (
    <div className="calculator-box">
      <h2>📊 SIP Calculator</h2>
      <div className="sliders-section">
        {/* Left side: Sliders */}
        <div className="sliders-section">
          <div className="input-group">
            <label>Monthly Investment: ₹{monthlyInvestment}</label>
            <input
              type="range"
              min="100"
              max="100000"
              step="100"
              value={monthlyInvestment}
              onChange={(e) => setMonthlyInvestment(e.target.value)}
            />
          </div>

          <div className="input-group">
            <label>Expected Return Rate (%): {annualRate}</label>
            <input
              type="range"
              min="1"
              max="30"
              step="0.1"
              value={annualRate}
              onChange={(e) => setAnnualRate(e.target.value)}
            />
          </div>

          <div className="input-group">
            <label>Investment Period (Years): {years}</label>
            <input
              type="range"
              min="1"
              max="40"
              value={years}
              onChange={(e) => setYears(e.target.value)}
            />
          </div>

          <button onClick={calculateSIP}>Calculate</button>

          {maturityAmount && (
            <div className="result">
              {isNaN(maturityAmount) ? (
                <h3 style={{ color: "red" }}>{maturityAmount}</h3>
              ) : (
                <>
                  <h3>Maturity Amount: ₹{Number(maturityAmount).toLocaleString()}</h3>
                  <p>Total Invested: ₹{Number(totalInvested).toLocaleString()}</p>
                  <p>Estimated Returns: ₹{Number(totalReturn).toLocaleString()}</p>
                </>
              )}
            </div>
          )}
        </div>

        {/* Right side: Circular progress */}
        <div className="circular-section">
          <div style={{ width: 160 }}>
            <CircularProgressbar
              value={progressValue}
              maxValue={100}
              text={`${annualRate}%\n${years} yrs`}
              styles={buildStyles({
                pathColor: "#0076ff",
                textColor: "#222",
                trailColor: "#eee",
                textSize: "12px"
              })}
            />
          </div>
        </div>
      </div>
    </div>
  );
}

export default SIPCalculator;