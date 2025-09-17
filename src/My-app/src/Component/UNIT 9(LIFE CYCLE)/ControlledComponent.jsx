import React,{useState} from "react";
function ControlledForm() {
    const[name, setName]=useState('')

    const handleSubmit=(e)=>{
        e.preventDefault();
        alert(`Submitted Name : ${name}`)
    }

    return(
        <>
        <h1>Controlled Component</h1>
        <form onSubmit={handleSubmit}>
            <input type="text" value={name} onChange={(e)=>setName(e.target.value)} placeholder="Enter Name"/>
            <button type="submit">Submit</button>
        </form>
        <p>Typed Name: {name}</p>
        </>
    )
}
export default ControlledForm;