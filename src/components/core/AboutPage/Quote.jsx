import React from "react";
import HighlightText from "../HomPage/HighlightText";




const Quote=()=>{
    return(
        <div>
            We are passionate about revolutionizing the way to learn our innovation platform
            <HighlightText text={"combines technology"}/>
            <span className="text-brown-500">
                {" "}
                expertise
            </span>
            , and community to create an 
            <span className="text-brown-500">
                {" "}
                unparalled educational expirence.
            </span>
        </div>
    )
}
export default Quote;