import React, { useEffect, useState } from "react";
 
function UseEffectExample(){
 
    const [time, setTime]=useState(1);
 
    // useEffect(()=>{
    //     setTimeout(()=>{
    //         setTime((time)=>time+1)
    //     },1000)
    // })  //Everytime rendering
 
    // useEffect(()=>{
    //     setTimeout(()=>{
    //         setTime((time)=>time+1)
    //     },1000)
    // },[])  //Rendering only once
 
    // return(
    //     <>
    //     <h1>Seconds - {time}</h1>
    //     </>
    // )
 
 
    const [count, setCount]=useState(0)
    const [calculation, setCalculation]=useState(0)
 
    useEffect(()=>{
        setCalculation(()=>count*100)
        console.log("useEffect() Hook Called")
    },[count])
 
    return(
        <>
        <p>Count Value : {count}</p>
        <button onClick={()=>setCount((count)=>count+1)}> +</button>
        <p>Amount : {calculation}</p>
        </>
    )
 
}
export default UseEffectExample;