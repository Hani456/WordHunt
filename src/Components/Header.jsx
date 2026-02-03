import React from "react";

const Header = ({word}) =>{
    return(
        <div>
            <h6 className="text-center text-uppercase header"> {word ? word : "Word Hunt"} </h6>
        </div>
    )
}

export default Header