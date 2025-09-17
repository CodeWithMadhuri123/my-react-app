// UNIT - 5 OBJECT LIST AND KEYS
import React from "react";

function ObjectListandKeys()
{
    const product={
        Name:"Laptop",
        Brand:"Dell",
        Price:"RS 50000/-",
        InStock:true
    }
    return(
        <>
        <ul>
            {
                Object.entries(product).map(([key,value])=>(<li key ={key}><strong>{key}</strong> - {value.toString()}</li>))
            }
            </ul>
            </>
    )
}
export default ObjectListandKeys