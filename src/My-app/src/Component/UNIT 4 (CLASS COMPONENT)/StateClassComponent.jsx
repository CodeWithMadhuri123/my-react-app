//UNIT - 4 STATE CLASS COMPONENTS
import React from "react";
class StateClassComponent extends React.Component{
    constructor(props){
        super(props);
        this.state={count:0}
    }
    increment=()=>{
        this.setState({count:this.state.count+1})
    }
    decrement=()=>{
        this.setState({count:this.state.count-1})
    }
    reset=()=>{
        this.setState({count:0})
    }
    render() {
        return(
            <>
            <h2>Counter App - Class Component</h2>
            <h3>Count - {this.state.count} </h3>
            <div>
                <button onClick={this.increment}>Increment</button>
                <button onClick={this.reset}>Reset</button>
                <button onClick={this.decrement}>Decrement</button>
            </div>
            </>
        )
    }
}
export default StateClassComponent;