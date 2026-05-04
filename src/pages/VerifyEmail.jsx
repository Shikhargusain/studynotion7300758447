import React, { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import OTPInput from "react-otp-input";
import { useNavigate } from "react-router-dom";
import { sendOtp } from "../services/operation/authAPI";
import { signUp  } from "../services/operation/authAPI";
import { Link } from "react-router-dom";



    const VerifyEmail=()=>{
        const[otp,setOtp]=useState("");
        const dispatch=useDispatch();
        const navigate=useNavigate();

        const { signupData,loading}=useSelector((state)=>state.auth);
        const handleOnSubmit=(e)=>{
            e.preventDefault();
            const {
                accountType,
                firstName,
                lastName,
                email,
                password,
                confirmPassword,
                


            }=signupData;
          //  useEffect
            dispatch(signUp(accountType,firstName,lastName,email,password,confirmPassword,otp,navigate));
        }
        

        return(
             <div>
                {
                   loading?
                   (
                    <div> loading....</div>
                   ):(
                    <div>
                        <h1>Verify Email</h1>
                        <p>A verification code has been sent to you . Enter the code below</p>
                        <form onSubmit={handleOnSubmit}>
                            <OTPInput
                            value={otp}
                            onChange={setOtp}
                            numInputs={6}
                            renderSeparator={<span>-</span>}
                            renderInput={(props) => <input {...props} />}
                            
                            />
                            <button type="submit" 
                            className="w-full bg-yellow-50 py-[12px] px-[12px] rounded-[8px] mt-6 font-medium text-richblack-900"
            >
                                Verify email
                            </button>
                            
                        </form>
                               <div>
                                  <div className="mt-6 flex items-center justify-between">
                       <Link to="/login">
              <p className="flex items-center gap-x-2 text-richblack-5">
                Back To Login
              </p>
            </Link>
          </div>
          <button onClick={()=>dispatch(sendOtp(signupData.email))}>
            Resend it
          </button>

                  </div>
                </div>
                   )
                }

             </div>
        )
    }

    export default VerifyEmail;