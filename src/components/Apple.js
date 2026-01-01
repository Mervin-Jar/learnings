import React from "react";

class Apple extends React.Component{
    render() {
        const {appleInfo} = this.props;
        const {type, color} = appleInfo;
        return(
            <h2>I'm here with {type} and the color is {color}</h2>
        );
    }
}
export default Apple;