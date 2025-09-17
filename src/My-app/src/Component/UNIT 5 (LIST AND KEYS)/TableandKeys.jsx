import React from "react";
function TableandKeys(){
    const students = [
        {id:1, name:"Madhuri",age:29},
        {id:2, name:"Ravi", age:27},
        {id:3, name:"Mani", age:25},
        {id:4, name:"Nila", age:20}
    ]
    return(
        <>
        <div style ={{ padding:"20px" }}>
        <table border="1" cellPadding="10" style={{borderCollapse:"collapse",width:"50%",margin:"auto"}}>
            <thead>
                <th>id</th>
                <th>name</th>
                <th>age</th>
            </thead>
            <tbody>
                {students.map((student) => (
                    <tr key={students.id}>
                    <td>{student.id}</td>
                    <td>{student.name}</td>
                    <td>{student.age}</td>
                    </tr>
                )
                )
                }
            </tbody>
        </table>
        </div>
        </>
    )
}
export default TableandKeys 