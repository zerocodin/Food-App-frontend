import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";

import { FaRegEye } from "react-icons/fa";
import { FaRegEyeSlash } from "react-icons/fa";
import { FcGoogle } from "react-icons/fc";
import { serverUrl } from "../App";

const SignIn = () => {
  const primaryColor = "#ff4d2d";
  const hoverColor = "#e64323";
  const bgColor = "#fff9f6";
  const borderColor = "#ddd";

  const [showPassword, setShowPassword] = useState(false);
  const navigate = useNavigate();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const handleSignIn = async (e) => {
    try {
      e.preventDefault();
      const result = await axios.post(
        `${serverUrl}/api/auth/signIn`,
        {
          email,
          password,
        },
        { withCredentials: true },
      );

      console.log(result)
      // set all data empty
      setEmail("");
      setPassword("");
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
        className="bg-white rounded-xl shadow-lg w-full max-w-md p-8"
        style={{ border: `1px solid ${borderColor}` }}
      >
        <h1 className="text-3xl font-bold mb-2" style={{ color: primaryColor }}>
          Food Service
        </h1>

        <p className="text-gray-600 mb-4">
          Log in your account to explore food service
        </p>

        {/* email */}
        <div className="mb-4">
          <label
            htmlFor="email"
            className="block text-gray-700 font-medium mb-1"
          >
            Email
          </label>

          <input
            type="text"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className="w-full px-3 py-2 border rounded-lg focus:outline-none"
            placeholder="enter your email"
            style={{ border: `1px solid ${borderColor}` }}
          />
        </div>

        {/* password */}
        <div className="mb-4">
          <label
            htmlFor="password"
            className="block text-gray-700 font-medium mb-1"
          >
            Password
          </label>

          <div className="relative">
            <input
              type={`${showPassword ? "text" : "password"}`}
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="w-full px-3 py-2 border rounded-lg focus:outline-none"
              placeholder="enter your password"
              style={{ border: `1px solid ${borderColor}` }}
            />
            <button
              className="absolute right-3 top-3 text-gray-500 cursor-pointer"
              onClick={() => setShowPassword((last) => !last)}
            >
              {showPassword ? <FaRegEye /> : <FaRegEyeSlash />}
            </button>
          </div>
        </div>

        {/* forget password */}
        <div className="text-right mb-4 -mt-4 cursor-pointer text-[#ff4d2d]"
          onClick={()=> navigate('/forgot-password')}
        >
          Forgot Password
        </div>

        <div>
          <button
            className={`w-full font-bold rounded-lg py-2 transition duration-200 cursor-pointer bg-[#ff4d2d] text-white hover:bg-[#e64323]`}
            onClick={handleSignIn}
          >
            Sign In
          </button>

          <button className="w-full mt-4 flex items-center justify-center gap-2 border rounded-lg px-4 py-2 transition duration-200 border-gray-200 cursor-pointer hover:bg-gray-100">
            <FcGoogle size={20} />
            <span>Sign In with Google</span>
          </button>

          <p
            className="text-center mt-5 cursor-pointer"
            onClick={() => navigate("/signup")}
          >
            Don't have an account?{" "}
            <span className="text-[#ff4d2d]">Sign Up</span>
          </p>
        </div>
      </div>
    </div>
  );
};

export default SignIn;
