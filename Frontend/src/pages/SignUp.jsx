import React, { useState } from "react";
import { IoEyeOutline } from "react-icons/io5";
import { FaRegEyeSlash } from "react-icons/fa";
import { FcGoogle } from "react-icons/fc";
import { useNavigate } from "react-router-dom";
import axios from "axios";
import { serverUrl } from "../App";
import { GoogleAuthProvider, signInWithPopup } from "firebase/auth";
import { auth } from "../../firebase";
import { ClipLoader } from "react-spinners"
import { setUserData } from "../redux/userSlice";
import { useDispatch } from "react-redux";

function SignUp() {
  const primaryColor = "#ff4d2d";
  const bgColor = "#fff9f6";
  const borderColor = "#ddd";
  const [showPassword, setShowPassword] = useState(false);
  const [role, setRole] = useState("user");
  const navigate = useNavigate();
  const [fullname, setFullname] = useState("");
  const [email, setEmail] = useState("");
  const [mobile, setMobile] = useState("");
  const [password, setPassword] = useState("");
  const [err, setErr] = useState("");
  const [loading, setLoading] = useState(false);
  const dispatch=useDispatch();

  const handleSignUp = async () => {
    setLoading(true);
    try {
      const result = await axios.post(
        `${serverUrl}/api/auth/signup`,
        {
          fullname,
          email,
          mobile,
          password,
          role,
        },
        {
          withCredentials: true,
          headers: { "Content-Type": "application/json" },
        }
      );
      dispatch(setUserData(result.data));
      setErr("");
      setLoading(false);
    } catch (error) {
      setErr(error?.response?.data?.message);
      setLoading(false);
    }
  };

  const handleGoogleAuth = async () => {
    if (!mobile) {
      return setErr("Mobile Number is required");
    }
    const provider = new GoogleAuthProvider();
    const result = await signInWithPopup(auth, provider);
    try {
      const { data } = await axios.post(
        `${serverUrl}/api/auth/googleAuth`,
        {
          fullname: result.user.displayName,
          email: result.user.email,
          role,
          mobile,
        },
        {
          withCredentials: true,
          headers: { "Content-Type": "application/json" },
        }
      );
      dispatch(setUserData(data.data));
    } catch (error) {
      console.log(error);
    }
  };

  return (
    <div
      className="min-h-screen w-full flex items-center justify-center p-4"
      style={{ backgroundColor: bgColor }}
    >
      <div
        className={`bg-white rounded-xl shadow-lg w-full max-w-md p-8 border-[1px] `}
        style={{ border: `1px solid ${borderColor}` }}
      >
        <h1
          className={`text-3xl font-bold mb-2 text-colo`}
          style={{ color: primaryColor }}
        >
          TummyTime
        </h1>
        <p className="text-gray-600 mb-2">
          Create your account to get started with delicious food deliveries
        </p>

        {/* fullname */}
        <div className="mb-2">
          <label
            htmlFor="fullName"
            className="block text-gray-700 font-mediu, mb-1"
          >
            Full Name
          </label>
          <input
            type="text"
            className="w-full rounded-lg px-3 py-2 focus:outline-none focus:border-orange-500"
            placeholder="Enter your full name"
            style={{ border: `1px solid ${borderColor}` }}
            onChange={(e) => setFullname(e.target.value)}
            value={fullname}
            required
          />
        </div>
        {/* Email */}
        <div className="mb-2">
          <label
            htmlFor="email"
            className="block text-gray-700 font-mediu, mb-1"
          >
            Email
          </label>
          <input
            type="email"
            className="w-full rounded-lg px-3 py-2 focus:outline-none focus:border-orange-500"
            placeholder="Enter your Email"
            style={{ border: `1px solid ${borderColor}` }}
            onChange={(e) => setEmail(e.target.value)}
            value={email}
            required
          />
        </div>

        {/* Mobile Number */}
        <div className="mb-2">
          <label
            htmlFor="mobile"
            className="block text-gray-700 font-mediu, mb-1"
          >
            Mobile Number
          </label>
          <input
            type="text"
            className="w-full rounded-lg px-3 py-2 focus:outline-none focus:border-orange-500"
            placeholder="Enter your full name"
            style={{ border: `1px solid ${borderColor}` }}
            onChange={(e) => setMobile(e.target.value)}
            value={mobile}
            required
          />
        </div>
        {/* Password */}
        <div className="mb-2">
          <label
            htmlFor="password"
            className="block text-gray-700 font-mediu, mb-1"
          >
            Password
          </label>
          <div className="relative">
            <input
              type={`${showPassword ? "text" : "password"}`}
              className="w-full rounded-lg px-3 py-2 focus:outline-none focus:border-orange-500"
              placeholder="Enter Password"
              style={{ border: `1px solid ${borderColor}` }}
              onChange={(e) => setPassword(e.target.value)}
              value={password}
              required
            />
            <button
              className="absolute right-3 top-3 text-gray-800 cursor-pointer"
              onClick={() => setShowPassword((prev) => !prev)}
            >
              {!showPassword ? <IoEyeOutline /> : <FaRegEyeSlash />}
            </button>
          </div>
        </div>

        {/* Role Selection */}
        <div className="mb-2">
          <label
            htmlFor="role"
            className="block text-gray-700 font-mediu, mb-1"
          >
            Role
          </label>
          <div className="flex gap-2">
            {["user", "owner", "deliveryBoy"].map((r) => (
              <button
                className="flex-1 border rounded-xl px-3 py-2 text-center font-medium transition-color cursor-pointer"
                onClick={() => setRole(r)}
                style={
                  role == r
                    ? { backgroundColor: primaryColor, color: "white" }
                    : {
                        border: `1px solid ${primaryColor}`,
                        color: primaryColor,
                      }
                }
              >
                {r}
              </button>
            ))}
          </div>
        </div>
        <button
          className={`w-full font-semibold rounded-xl py-2 transition duration-200 cursor-pointer bg-[#ff4d2d] text-white hover:bg-[#e64323]`}
          onClick={handleSignUp}
          disabled={loading}
        >
          {loading ? <ClipLoader size={20} color="white"/>: "Sign UP"}
        </button>
        {err && <p className="text-red-500 text-center my-[10px]">{err}</p>}
        <button
          className="w-full mt-2 flex items-center justify-center gap-2 border rounded-xl px-4 py-2 transition duration-200 cursor-pointer border-gray-400 hover:bg-gray-100"
          onClick={handleGoogleAuth}
        >
          <FcGoogle size={20} />
          <span>Sign up with google</span>
        </button>
        <p className="text-center mt-6 " onClick={() => navigate("/signin")}>
          Already have an account ?{" "}
          <span className="text-[#ff4d2d] cursor-pointer">Sign In</span>
        </p>
      </div>
    </div>
  );
}

export default SignUp;
