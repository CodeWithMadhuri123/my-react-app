import React from "react";
class LifeCycleClassComponent extends React.Component{
    // constructor(props){
    //     super(props)
    //     this.state={message:"Hi Iam Madhuri D"}
    // }

    // componentWillMount(){
    //     this.state={message:"Welcome to Credo System"}
    // }

    // render(){
    //     return(
    //         <>
    //         <h2>State Value - {this.state.message}</h2>
    //         </>
    //     )
    // }

    // constructor(props){
    //     super(props)
    //     this.state={color:"Orange"}
    // }

    // componentDidMount(){
    //     setTimeout(()=>{this.setState({color:"White"})},5000)
    // }

    // render(){
    //     return(
    //         <>
    //         <h1>Favourite Color-{this.state.color}</h1>
    //         </>
    //     )
    // }

    constructor(props) {
        super(props)
        this.state={color:"Orange"}
    }

    shouldComponentUpdate(){
        return true
    }

    changeColor=()=>{
        this.setState({color:"white"})
    }

    render(){
        return(
            <>
            <h1>Color - {this.state.color}</h1>
            <button type="button" onClick={this.changeColor}>Change Color</button>
            </>
        )
    }
}
export default LifeCycleClassComponent;