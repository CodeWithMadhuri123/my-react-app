// UNIT - 5 ARRAY LIST AND KEYS
import React from "react";
function ArrayListandKeys()
{
    const topics=["HTML","CSS","BS","JS","React JS","Redux"]
    return(
        <>
        <h2>List And Keys - Array Values</h2>
        {
            topics.map((value,index)=>(<li key={index}>{value}</li>))
        }
        {
            topics.map((value,index)=>(<li key={index}>{value}</li>))
        }
        <select>
            <option>Please Select any one value</option>
            {
                topics.map((value,index)=>(<option key={index}>{value}</option>))
            }
        </select>
        </>
    )
}
export default ArrayListandKeys