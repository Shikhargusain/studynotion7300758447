import React from "react";
import HighlightText from "./HighlightText";
import KnowyourProgress from "../../../assets/Images/Know_your_progress.png"
import ComparewithOthers from "../../../assets/Images/Compare_with_others.png"
import PlanyourLesson from "../../../assets/Images/Plan_your_lessons.png"
import CTAButton from "../HomPage/Button"


const LearningLanguageSection=()=>{
    return(
        <div className="mt-[130px] mb-32">
            <div className="flex flex-col gap-5 items-center">
                <div className="text-4xl font-semibold text-center">
                    Your Swiss Knife for
                    <HighlightText text={"learning any language"}/>
                </div>
                <div className="text-center text-richblack-600 mx-auto text-base font-medium w-[70%]">
                    using the try with your the compition of the coding journey of ypur expirience of the collleg share 
                    with us plear of your heart eknie cneowbb jenocbeb cineinci cn es spspin kneknosnsrn  
                </div>
                <div className="flex flex-row items-center justify-center mt-5">
                    <img src={KnowyourProgress}
                    className="object-contain -mr-32"
                    />
                       <img src={ComparewithOthers}
                    className="object-contain"
                    />
                       <img src={PlanyourLesson}
                    className="object-contain -ml-36"
                    />
                    
                </div>
                <div className="w-fit">
                    <CTAButton active={true} linkto={"/signup"}>
                        <div >
                            Learn More
                        </div>
                    </CTAButton>
                </div>

            </div>
        </div>
    )
}
export default LearningLanguageSection;