//UNIT-3 STATE TOGGLE
import React, { useState } from "react";
 
function StateToggleMessage()
{
    const [show, setShow]=useState(true)
    const [click, setClick]=useState(true)
 
    return(
        <>
        <h1>Toggle Message Example</h1>
        <p>{show ? "Welcome Sridhar" : "Thank You Sridhar"}</p>
        <button onClick={()=>setShow(!show)}>Toggle</button>
 
        <p>{click ? "ON" : "OFF" }</p>
        <button onClick={()=>setClick(!click)}>Click</button> <br/>
 
 
        {/* <button onClick={()=>setClick(!click)}>{click ? "ON" : "OFF"}</button> */}
        </>
    )
}
export default StateToggleMessage

// doubt i have put state toggle as my file name and i have wrote export default statetoggle message but when i put my file name in app.js it is not 
// showing the output properly whereas if i put export default StateToggleMessage it is showing the output why???