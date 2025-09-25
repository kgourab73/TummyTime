import React, { useState } from "react";
import { IoMdArrowRoundBack } from "react-icons/io";
import { useNavigate } from "react-router-dom";
import axios from "axios";
import { serverUrl } from "../App";
import { ClipLoader } from "react-spinners";


function ForgotPassword() {
  const [step, setStep] = useState(1);
  const [email, setEmail] = useState("");
  const [otp, setOtp] = useState("");
  const [newPassword, setNewPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const navigate=useNavigate()
  const [err,setErr]=useState("");
  const [loading,setLoading]=useState(false);


  const handleSendOtp=async()=>{
    setLoading(true);
    try {
        const result=await axios.post(`${serverUrl}/api/auth/sendOtp`,{email},{withCredentials:true,headers: { "Content-Type": "application/json" }});
        console.log(result);
        setStep(2);
        setErr("");
        setLoading(false);
    } catch (error) {
        setErr(error?.response?.data?.message);
        setLoading(false);
    }
  }

  const handleverifyOtp=async()=>{
    setLoading(true);
    try {
        const result=await axios.post(`${serverUrl}/api/auth/verifyOtp`,{email,otp},{withCredentials:true,headers: { "Content-Type": "application/json" }});
        console.log(result);
        setStep(3);
        setErr("");
        setLoading(false);
    } catch (error) {
        setErr(error?.response?.data?.message);
        setLoading(false);
    }
  }

  const handleResetPassword=async()=>{
    setLoading(true);
    if(newPassword!==confirmPassword){
        alert("Password and confirm password should be same");
        return null;
    }
    try {
        const result=await axios.post(`${serverUrl}/api/auth/resetPassword`,{email,newPassword},{withCredentials:true,headers: { "Content-Type": "application/json" }});
        console.log(result);
        navigate("/signin");
        setErr("");
        setLoading(false);
    } catch (error) {
        setErr(error?.response?.data?.message);
        setLoading(false);
    }
  }
  return (
    <div className="flex w-full min-h-screen justify-center items-center p-4 bg-[#fff9f6]">
      <div className="bg-white p-8 rounded-xl shadow-lg w-full max-w-md">
        <div className="flex items-center gap-2 mb-4">
          <IoMdArrowRoundBack className="text-[#ff4d2d] cursor-pointer" size={30} onClick={()=>navigate("/signin")}/>
          <h1 className="text-2xl font-bold text-center text-[#ff4d2d]">
            Forgot Password
          </h1>
        </div>

        {step == 1 && (
          <div>
            <div className="mb-6">
              <label
                htmlFor="email"
                className="block text-gray-700 font-mediu, mb-1"
              >
                Email
              </label>
              <input
                type="email"
                className="w-full rounded-lg px-3 py-2 focus:outline-none focus:border-orange-500 border-[1px] border-gray-300"
                placeholder="Enter your Email"
                onChange={(e) => setEmail(e.target.value)}
                value={email}
                required
              />
            </div>
            <button className={`w-full font-semibold rounded-xl py-2 transition duration-200 cursor-pointer bg-[#ff4d2d] text-white hover:bg-[#e64323]` } onClick={handleSendOtp} disabled={loading}>{loading?<ClipLoader size={20} color="white"/>:"Send OTP"}</button>
            {err &&<p className="text-red-500 items-center my-[10px]">{err}</p>}
          </div>
        )}

        {step == 2 && (
          <div>
            <div className="mb-6">
              <label
                htmlFor="otp"
                className="block text-gray-700 font-mediu, mb-1"
              >
                Enter OTP
              </label>
              <input
                type="text"
                className="w-full rounded-lg px-3 py-2 focus:outline-none focus:border-orange-500 border-[1px] border-gray-300"
                placeholder="Enter OTP"
                onChange={(e) => setOtp(e.target.value)}
                value={otp}
                required
              />
            </div>
            <button className={`w-full font-semibold rounded-xl py-2 transition duration-200 cursor-pointer bg-[#ff4d2d] text-white hover:bg-[#e64323]`} onClick={handleverifyOtp} disabled={loading}>{loading?<ClipLoader size={20} color="white"/>:"Verify OTP"}</button>
            {err && <p className="text-red-500 items-center my-[10px]">{err}</p>}
          </div>
        )}


        {step == 3 && (
          <div>
            <div className="mb-6">
              <label
                htmlFor="newPassword"
                className="block text-gray-700 font-mediu, mb-1"
              >
                New Password
              </label>
              <input
                type="text"
                className="w-full rounded-lg px-3 py-2 focus:outline-none focus:border-orange-500 border-[1px] border-gray-300"
                placeholder="Enter New Password"
                onChange={(e) => setNewPassword(e.target.value)}
                value={newPassword}
                required
              />
            </div>
            <div className="mb-6">
              <label
                htmlFor="confirmPassword"
                className="block text-gray-700 font-mediu, mb-1"
              >
                Confirm Password
              </label>
              <input
                type="text"
                className="w-full rounded-lg px-3 py-2 focus:outline-none focus:border-orange-500 border-[1px] border-gray-300"
                placeholder="Confirm Password"
                onChange={(e) => setConfirmPassword(e.target.value)}
                value={confirmPassword}
                required
              />
            </div>
            <button className={`w-full font-semibold rounded-xl py-2 transition duration-200 cursor-pointer bg-[#ff4d2d] text-white hover:bg-[#e64323]`} onClick={handleResetPassword} disabled={loading}>{loading?<ClipLoader size={20} color="white"/>:"Reset Password"}</button>
            {err && <p className="text-red-500 items-center my-[10px]">{err}</p>}
          </div>
        )}
      </div>
    </div>
  );
}

export default ForgotPassword;
