import React from "react";
class PropsClassComponent extends React.Component{
    render()
    {
    return(
        <>
        <p>Props Class Component-{this.props.name}</p>
        </>
    )
}
}
export default PropsClassComponent