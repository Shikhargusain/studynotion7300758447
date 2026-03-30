import React, { useState } from "react";
import {HomePageExplore} from "../../../data/homepage-explore";
import HighlightText from "./HighlightText";


const tabsName=[
    "free",
    "new to coding",
    "most popular",
    "skill path",
    "career paths",
]

const ExploreMore=()=>{
    const [currentTab,setCurrentTab]=useState(tabsName[0]);
    const[courses,setCourses]=useState(HomePageExplore[0].courses);
    const[currentCard,setCurrentCard]=useState(HomePageExplore[0].courses[0].heading);

    const setMyCard=(value)=>{
        setCurrentTab(value);
        const result= HomePageExplore.filter((courses)=> courses.tag===value)
        setCourses(result[0].courses);
        setCurrentCard(result[0].courses[0].heading);

    }
    return(
        <div>
            <div className="text-4xl font-semibold text-center">
                Unlock the 
                <HighlightText text={"Power of code"}/>
            </div>
            

        </div>
    )
}
export default ExploreMore;