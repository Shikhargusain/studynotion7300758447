import React from "react";
import { FaLongArrowAltRight } from "react-icons/fa";
import { Link } from "react-router-dom";
import HighlightText from "../components/core/HomPage/HighlightText";
import CTAButton from "../components/core/HomPage/Button";
import Banner from "../assets/Images/banner.mp4"
import  CodeBlocks  from "../components/core/HomPage/CodeBlocks";
import LearningLanguageSection from "../components/core/HomPage/LearningLanguageSection";
import TimelineSection from "../components/core/HomPage/TimelineSection";
import InstructorSection from "../components/core/HomPage/InstructorSection";
import Footer from "../components/core/HomPage/commen/Footer";
import ExploreMore from "../components/core/HomPage/ExploreMore"

const Home=()=>{
    return(
        <div>
            <div className="relative mx-auto flex flex-col w-11/12 max-w-maxContent items-center text-white justify-between
            ">
                <Link to={"/signup"}>
                <div className="group  p-1 mt-16 py-1 mx-auto rounded-full bg-richblack-800 font-bold text-richblack-200
                transition-all duration-200 hover:scale-95 w-fit">
                    <div className="flex flex-row items-center gap-2 rounded-full px-10 py-[5px]
                    transition-all duration-200 group-hover:bg-richblack-900">
                        <p>Become an Instructer</p>
                        <FaLongArrowAltRight/>
                    </div>
                </div>
                
                
                </Link>
              <div className=" text-center text-4xl font-semibold mt-7">
                    Empower Your Future With 
                    <HighlightText text={"Coding Skills"}/>
                
                </div>
                <div className="w-[90%] mt-4 text-center font-bold text-lg text-richblack-300">
                   With our online courses , you can learn at own pace, from anywhere in the world and get access to a wealth of resources, including hand-on project, quizzes, and personalized feedback from instructors.   
                
             </div>
             <div className="flex flex-row gap-7 mt-8">
                <CTAButton active={true} linkto={"/Signup"}>
                    Learn More
                </CTAButton>
                <CTAButton active={false} linkto={"/Login"}>
                    Book a Demo
                </CTAButton>
             </div>
             <div className="mx-3 my-12 shadow-xl shadow-blue-300 rounded-2xl overflow-hidden">
    <video muted loop autoPlay className="w-full h-full object-cover">
        <source src={Banner} />
    </video>
</div>

             <div>
                <CodeBlocks
                position={"lg:flex-row"}
                heading={
                        <div className="text-4xl font-semibold">
                            Unlock Your
                            <HighlightText text={"coding potential"}/>
                             with our online courses
                         </div>


                }
                subHeading={"This online course provides practical learning, clear lessons, hands-on projects, expert guidance, and flexible study options to help you grow your skills and achieve your career goals"}
                ctabtn1={
                    {
                        btnText:"try it yourself",
                        linkto: "/signup",
                        active:true,
                    }
                }
                ctabtn2={
                      {
                        btnText:"learn more",
                        linkto: "/login",
                        active:false,
                    }

                }   
                codeblock={`<!DOCTYPE html>\n<html lang="en">\n<head>\n<meta charset="UTF-8" />`}
                codecolor={"text-yellow"}
               
               
               />
             </div>
                 <div>
                <CodeBlocks
                position={"lg:flex-row-reverse"}
                heading={
                        <div className="text-4xl font-semibold">
                            Unlock Your
                            <HighlightText text={"coding potential"}/>
                             with our online courses
                             
                         </div>
                   


                }
                subHeading={"This online course provides practical learning, clear lessons, hands-on projects, expert guidance, and flexible study options to help you grow your skills and achieve your career goals"}
                ctabtn1={
                    {
                        btnText:"try it yourself",
                        linkto: "/signup",
                        active:true,
                    }
                }
                ctabtn2={
                      {
                        btnText:"learn more",
                        linkto: "/login",
                        active:false,
                    }

                }   
                codeblock={`<!DOCTYPE html>\n<html lang="en">\n<head>\n<meta charset="UTF-8" />`}
                codecolor={"text-yellow"}
               
               
               />
             </div>
                    <ExploreMore/>


               <div className="bg-pure-grey-5 text-richblack-700">
                   <div className="homepage_bg h-[310px]">
                    
                    <div className="w-11/12 max-w-maxContent flex flex-col  items-center justify-between gap-5 mx-auto">
                    <div className="h-[150px]"></div>
                     <div className="flex flex-row gap-7 text-white">
                        <CTAButton active={true} linkto={"/signup"}>
                        <div className="flex items-center gap-3">
                            Explore Full Catalog
                            <FaLongArrowAltRight/>
                        </div>

                        </CTAButton>
                        <CTAButton active={false} linkto={"/signup"}>
                        <div>
                            Learn More
                        </div>

                        </CTAButton>

                    </div>

                    </div>

                   </div>
                   <div className="mx-auto w-11/12 max-w-maxContent flex flex-col items-center justify-between gap-7">
                   <div className=" flex flex-row gap-5 mb-10 mt-[150px]">
                        <div className="text-4xl font-semibold w-[45%]">
                            Get the Skills you need for a 
                            <HighlightText text={"Job that is in demand"}/>


                        </div>
                          <div className="flex flex-col gap-10 w-[40%] items-start">
                        <div className="text-[16px]">
                            The modern studynotin is the loren icneione ncc smwedm nkoew kncecw  ckewck  ec cc cc
                            ece dedxs rcds exw edxwd rf xxw wxaaaw wdw dedw.

                        </div>
                        <CTAButton active={true} linkto={"/signup"}>
                                <div>
                                    Learn More
                                </div>

                        </CTAButton>

                   </div>


                   </div>
                 
                   </div>
                   <TimelineSection/>
                   <LearningLanguageSection/>

                </div>

        </div>
        <div className="w-11/12 mx-auto max-w-maxContent flex flex-col items-center justify-between gap-8
        bg-richblack-900 text-white">

            <InstructorSection/>
            <h2 className="text-center text-4xl font-semibold mt-10">review from other learners</h2>


        </div>
        {/* <Footer/> */}

       <div>
        <Footer></Footer>
       </div>

              


        </div>
    )
}
export default Home;