//Input Type - UNIT 3 STATE INPUT FIELD
import React,{useState} from "react";
function StateInputField()
{
    const[name,setName] = useState("")
    return(
        <>
        <h1> Input Field Example</h1>
        <input type="text" value={name} onChange={(event)=>setName(event.target.value)} placeholder="Enter Your Name"/>
        <h3>Welcome,{name}</h3>
        </>
    )
}
export default StateInputField