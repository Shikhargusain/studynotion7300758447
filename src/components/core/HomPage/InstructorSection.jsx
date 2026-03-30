import React from "react";
import instructor from "../../../assets/Images/Instructor.png"
import HighlightText from "./HighlightText";
import CTAButton from "../../../components/core/HomPage/Button"

    const InstructorSection=()=>{
        return(
            <div className="mt-16">
              <div className="flex flex-row gap-20 items-center">
                <div className="w-[50%]">
                    <img src={instructor}
                    className="shadow-white"
                    
                    />

                </div>
                <div className="w-[50%] flex flex-col gap-10">
                    <div className="text-4xl font-semibold gap-10 w-[50%]"> Become an 
                        <HighlightText text={"Instructor"}/>
                    </div>
                    <p className="font-medium text-[16px] w-[80%] text-richblack-300">
                        Instructorform the white of the studyNotion we provicde the tools and while skills what you love
                        of your progress of the studynotion of the tools and activity of the playground
                    </p>
                   <div className="w-fit">
                     <CTAButton active={true} linkto={"/signup"}>
                    <div className="flex flex-row gap-2">
                        Start Learning Today


                    </div>

                    </CTAButton>
                   </div>

                </div>
                
                </div>  
            </div>

        )
    }
    export default InstructorSection