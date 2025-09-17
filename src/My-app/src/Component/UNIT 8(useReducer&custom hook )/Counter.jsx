import React from "react";
import useCounter from "./CounterComponent";
function Counter(){
    const{count,increment,decrement,reset}=useCounter(0)
    return(
        <>
        <div>
            <h2>Custom Hook Counter App</h2>
            <h3>{count}</h3>
            <div>
                <button onClick={increment}>+</button>
                <button onClick={decrement}>-</button>
                <button onClick={reset}>Reset</button>
            </div>
        </div>
        </>
    )
}
export default Counter