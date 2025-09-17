import React, {useRef} from "react";

function UnControlledForm(){
    const nameRef=useRef()
    const emailRef=useRef()

    const handleSubmit=(e)=>{
        e.preventDefault()
        alert(`Submitted Name: $ {nameRef.current.value} - ${emailRef.current.value}`)
    }

    return(
        <>
        <h1> UnControlled Component</h1>
        <form onSubmit={handleSubmit}>
            <input type="text" ref={nameRef} placeholder="Enter Name"/>
            <input type="text" ref={emailRef} placeholder="Enter Email"/>
            <button type="submit">Submit</button>
        </form>
        </>
    )
}
export default UnControlledForm;