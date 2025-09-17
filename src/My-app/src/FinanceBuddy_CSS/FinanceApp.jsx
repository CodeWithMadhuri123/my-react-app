import React, {useState} from "react";
import PPFCalculator from "./PPFCalculator";
import FDCalculator from "./FDCalculator";
import EMICalculator from "./EMICalculator";
import SIPCalculator from "./SIPCalculator";
import './FinanceApp.css';

function FinanceApp(){
    const[activeCalc, setActiveCalc] = useState('ppf');
    return(
        <div className="app-title">
            <h1> Finance Buddy</h1>

            <div className="tabs">
                <button className={activeCalc === 'ppf' ? 'active' : ''} onClick={() => setActiveCalc('ppf')}> PPF</button>
                <button className={activeCalc === 'fd' ? 'active' : ''} onClick={() => setActiveCalc('fd')}>FD</button>
                <button className={activeCalc === 'emi' ? 'active' : ''} onClick={() => setActiveCalc('emi')}>EMI</button>
                <button className={activeCalc === 'sip' ? 'active' : ''} onClick={() => setActiveCalc('sip')}>SIP</button>
            </div>

            <div className="calculator-area">
                {activeCalc === 'ppf' && <PPFCalculator />}
                {activeCalc === 'fd' && <FDCalculator />}
                {activeCalc === 'emi' && <EMICalculator />}
                {activeCalc === 'sip' && <SIPCalculator />}
            </div>
        </div>
    )
}
export default FinanceApp;