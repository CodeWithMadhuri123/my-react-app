// UNIT - 6 CSS & BS

import React,{useState} from "react";
import './SIC.css'
function SIC(){
    const[principal,setPrincipal]=useState('')
    const[rate,setRate]=useState('')
    const[time,setTime]=useState('')
    const[interest,setInterest]=useState(null)

    const calculateInterest= () => {
        if(principal && rate && time){
            const result = (principal*rate*time)/100
            setInterest(result.toFixed(2))
        }
        else{
            alert("Please fill in all the fields!!")
        }
    }
    return(
        <>
        <div className="container">
        <h2>Simple Interest Calculator</h2>
        <div className="input-group">
        <label>Principal Amount:</label>
        <input type="number"value={principal} onChange={(e)=>setPrincipal(e.target.value)} placeholder="Enter Principal"/>
        </div>
        <div className="input-group">
            <label>Rate of Interest (%) :</label>
            <input type ="number" value={rate} onChange={(e)=>setRate(e.target.value)} placeholder="Enter Rate"/>
        </div>
        <div className="input-group">
            <label> Time (in Years):</label>
            <input type="number" value={time} onChange={(e)=>setTime(e.target.value)} placeholder="Enter time"/>
        </div>
        <button onClick={calculateInterest}>Calculate</button>
        {
            interest && (
            <div className="result">
                <h3>Simple Interest : RS {interest}</h3>
            </div>
        )}
        </div>
        </>
    )
}
export default SIC