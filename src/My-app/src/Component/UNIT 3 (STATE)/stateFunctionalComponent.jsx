//Counter App
// import React, {useState} from "react";
// function StateFunctionalComponent() 
// {
//     const [count,setCount] = useState(0)
//     return(
//         <>
//         <h1>Counter App - useState </h1>
//         <h3>Count-{count}</h3>
//         <div>
//             <button onClick={()=>setCount(count+1)}>Increment</button>
//             <button onClick={()=>setCount(0)}>Reset</button>
//             <button onClick={()=>setCount(count-1)}>Decrement</button>
//         </div>
//         </>
//     )
// }
// export default StateFunctionalComponent;


import React,{ useState } from "react";
function StateFunctionalComponent()
{
    const [msg,setMsg]=useState ("Welcome to Credo Systemz")
    return(
        <>
        <h3> Content - {msg}</h3>
        <button onClick={()=> setMsg("Thanks to visit Credo Systemz!! Happy Learning!!")}>Click</button>
        </>
    )
}
export default StateFunctionalComponent;