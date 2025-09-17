import React,{useReducer} from "react";
const initialState = 0;
const reducer = (state,action)=>{
    switch(action.type){
        case'INCREMENT':
        return state+1;
        case'DECREMENT':
        return state-1;
        case'RESET':
        return 0;
        default:
            return state
    }
}
function MyReducerExample(){
    const[count,dispatch]=useReducer(reducer,initialState);
    return(
        <>
        <div styles={styles.container}>
            <h2>useReducer - Counter App</h2>
            <h3>{count}</h3>
            <div>
                <button style={styles.btn} onClick={()=>dispatch({type:'INCREMENT'})}>+</button>
                <button style={styles.btn} onClick={()=>dispatch({type:'DECREMENT'})}>-</button>
                <button style={styles.btn} onClick={()=>dispatch({type:'RESET'})}>Reset</button>
            </div>
        </div>
        </>
    )
}

const styles ={
    container:{
        textAlign:'center',
        fontFamily:'Arial',
        padding:'20px'
    },
    btn:{
        margin:'5px',
        padding:'10px 15px',
        fontSize:'16px',
        cursor:'pointer'
    }
}
export default MyReducerExample