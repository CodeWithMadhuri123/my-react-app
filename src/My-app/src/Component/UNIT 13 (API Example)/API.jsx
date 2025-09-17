import React,{useEffect,useState} from "react";

function APIExample(){
    const [data,setData] = useState([])

    useEffect(()=>{
        fetch ('https://jsonplaceholder.typicode.com/posts')
            .then((res)=>res.json())
            .then((result)=>setData(result))
            .catch((error)=>console.log('Error :',error))
        
    },[])

    return(
        <>
        <h1>Post</h1>

        {
            data.map((item)=>(
                <div key={item.id}>
                    <h4>{item.title}</h4>
                    <p>{item.body}</p>

                </div>
            ))
        }
        </>
    );
}
export default APIExample;