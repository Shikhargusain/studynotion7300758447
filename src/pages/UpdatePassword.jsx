import react, { useState } from "react";
import { Form } from "react-hook-form";
import { useDispatch, useSelector } from "react-redux";
import { resetPassword } from "../services/operation/authAPI";
import { useLocation } from "react-router-dom";
import { FaRegEye } from "react-icons/fa";
import {FaEyeSlash} from "react-icons/fa"
import { Link } from "react-router-dom";

    const UpdatePassword=()=>{
        const[formData,setFormData]=useState({
            password:"",
            confirmPassword:"",
        })
        const dispatch=useDispatch();
        const location=useLocation();
        const [showPassword,setShowPassword]=useState(false);
        const [showConfirmPassword,setShowConfirmPassword]=useState(false);
        const{loading}=useSelector((state)=>state.auth);
        const  handleOnChange=(e)=>{
            setFormData((prevData)=>(
                {
                    ...prevData,
                    [e.target.name]:e.target.value,
                }
            ))
        }
        const[passsword,confirmPassword]=formData;
        const handleOnSubmit=(e)=>{
            e.preventDefault();
            const token=location.pathname.split('/').at(-1);
            dispatch(resetPassword(password,confirmPassword,token));


        }
        return(
            <div>
            {
                loading ? (
                    <div> Loading... </div>
                ) :(
                    <div>
                        <h1>choose new password</h1>
                        <p>Almost done enter ypur new password anr your all set</p>
                            <form onSubmit={handleOnSubmit}>
                                <label>
                                    <p>New passsword</p>
                                    <input
                                    required
                                    type={showPassword?"text":"password"}
                                    name="password"
                                    value={password}
                                    onChange={handleOnChange}
                                    
                                    
                                    />
                                    <span
                                    onClick={()=> setShowPassword((prev)=>!prev)}
                                    >
                                        {
                                            showPassword? <FaEyeSlash fontSize={24}/> : <FaRegEye fontSize={24}/>
                                        }

                                    </span>
                                </label>

                                 <label>
                                    <p> confirm New passsword</p>
                                    <input
                                    required
                                    type={showConfirmPassword?"text":"password"}
                                    name="confirmPassword"
                                    value={confirmPassword}
                                    onChange={handleOnChange}
                                    
                                    
                                    />
                                    <span
                                    onClick={()=> setShowConfirmPassword((prev)=>!prev)}
                                    >
                                        {
                                            showConfirmPassword? <FaEyeSlash fontSize={24}/> : <FaRegEye fontSize={24}/>
                                        }

                                    </span>
                                </label>
                            </form>
                    </div>
                )
            }                

            </div>
        )
    }
    export default UpdatePassword;