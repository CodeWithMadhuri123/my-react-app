import React from "react";

function ArrayofObjects(){
    const users=[
        {id:1,name:"Madhuri",age:24},
        {id:2,name:"Ravi",age:25},
        {id:3,name:"Sachin",age:27},
        {id:4,name:"Priya",age:30}
    ]
    return(
        <>
        <ul>
            {
                users.map(user=>(<li key={user.id}>{user.id} - {user.name} - {user.age}</li>))
            }
        </ul>
        <ol>
          {
            users.map(user=>(<li key={user.id}>{user.id} - {user.name} - {user.age}</li>))
          }
        </ol>
        <select>
            {
                users.map(user=>(<option key={user.id}>{user.id} - {user.name} - {user.age}</option>))
            }
        </select>
        </>
    )
}
export default ArrayofObjects