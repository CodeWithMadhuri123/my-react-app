import React,{useState} from "react";
import { useNavigate } from "react-router-dom";
function PPF(){
    const [amount,setAmount]=useState('');
    const[maturity,setMaturity]=useState(null);
    const[error,setError]=useState('');
    const rate=0.071; //7.1% PPF Interest
    const time=15;  //15 years
    const n = 1;  //compounded anually

    const navigate = useNavigate()


    const handleSubmit=(e)=>{
        e.preventDefault();
        const p=Number(amount);
        if(p<500 || p>150000){
            setError("Amount must be between Rs 500 and Rs 1,50,000")
            setMaturity(null)
        }
        else{
            setError('')
            const maturityAmount = p*(((Math.pow(1+rate,time)-1)/rate)*(1+rate));
            setMaturity(maturityAmount.toFixed(2))
        }
    }
    return(
        <>
        <div className="container mt-5">
            <h2 className="text-center">PPF Calculator</h2>
            <form onSubmit={handleSubmit} className="border p-4 rounded shadow-sm bg-light">
                <div className="mb-3">
                    <label className="form-label">Yearly Deposit Amount(RS): </label>
                    {/* <input type="number" className="form-control" placeholder="Enter between 500 and 150000" value={amount} 
                    onChange={(e)=>setAmount(e.target.value)} min="500" max="150000" required/> */}
                    <input type="number" className="form-control" placeholder="Enter between 500 and 150000" value={amount} 
                    onChange={(e)=>setAmount(e.target.value)} required/>
                    <br/>
                    <button type="submit" className="btn btn-primary">Calculate</button>
                </div>
                {
                    error && <p className="mt-3 text-danger">{error}</p>
                }
                {
                    maturity &&( <div className="alert alert-success mt-3">
                        <h5>Maturity Amount after 15 years: </h5>
                        <strong> RS - {maturity}</strong>
                    </div>
                    )
                }
<br/> <br/>
                <button className="btn btn-primary" onClick={()=>navigate("/")}>Go to Home Page</button> <br/> <br/>
                <button className="btn btn-primary" onClick={()=>navigate("/Blog")}>Go to Blog Page</button> <br/> <br/>
                <button className="btn btn-primary" onClick={()=>navigate("/Contact")}>Go to Contact Page</button> <br/> <br/>

            </form>
        </div>
        </>
    )
}
export default PPF
