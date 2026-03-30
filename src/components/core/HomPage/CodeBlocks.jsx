import React from "react";
import CTAButton from "./Button";
import HighlightText from "./HighlightText";
import { FaLongArrowAltRight } from "react-icons/fa";
import { TypeAnimation } from "react-type-animation";



const CodeBlocks=({position,heading,subHeading,ctabtn1,ctabtn2,codeblock,backgroundgradiant,codecolor})=>{
    return(
        <div className={`flex ${position} my-20 justify-between gap-18`}>
            <div className="w-[50%] flex flex-col gap-8">
                {heading}
                <div className="text-richblack-300 font-bold">
                        {subHeading}
                </div>
                <div className="flex gap-7 mt-7">
                    <CTAButton active={ctabtn1.active} linkto={ctabtn2.linkto}>
                        <div>
                            {ctabtn1.btnText}
                            <FaLongArrowAltRight/>
                        </div>
                    </CTAButton>
                     <CTAButton active={ctabtn2.active} linkto={ctabtn2.linkto}>
                       {ctabtn2.btnText}
                    </CTAButton>

                </div>
            </div>
            <div className="h-fit flex flex-row text-[10px] w-[100%] py-4 lg:w-[500px]  bg-gradient-to-r from-[#0f172a] via-[#1e293b] to-[#3b82f6]
    rounded-xl shadow-xl shadow-blue-500/20">
                <div className="text-center flex flex-col w-[10%] text-richblack-400 font-inter font-bold">
                    <p>1</p>
                    <p>2</p>
                    <p>3</p>
                    <p>4</p>
                    <p>5</p>
                    <p>6</p>
                    <p>7</p>
                    <p>8</p>
                    <p>9</p>
                    <p>10</p>
                    <p>11</p>


                </div>
                <div className={`w-[90%] flex flex-col  font-bold font-mono ${codecolor} pr-2`}>
                <TypeAnimation
                sequence={[codeblock,2000,""]}
                repeat={Infinity}
                style={
                    {whiteSpace:"pre-line",
                       display:"block" ,
                    }
                }
                omitDeletionAnimation={true}
                />
                </div>
            </div>

        </div>
    )
}


export default CodeBlocks;