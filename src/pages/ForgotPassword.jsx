import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";

import { IoIosArrowRoundBack } from "react-icons/io";
import { FaRegEye } from "react-icons/fa";
import { FaRegEyeSlash } from "react-icons/fa";
import { serverUrl } from "../App";

const ForgotPassword = () => {
  const navigate = useNavigate();

  const [showPassword, setShowPassword] = useState(false);
  const [showPassword1, setShowPassword1] = useState(false);
  const [step, setStep] = useState(1);
  const [email, setEmail] = useState("");
  const [OTP, setOTP] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");

  const handleSendOtp = async (e) => {
    e.preventDefault();

    try {
      const result = await axios.post(
        `${serverUrl}/api/auth/send-otp`,
        {
          email,
        },
        { withCredentials: true },
      );

      console.log(result);
      setStep(2);
    } catch (error) {
      console.log(error);
    }
  };

  const handleVerifyOtp = async (e) => {
    e.preventDefault();

    try {
      const result = await axios.post(
        `${serverUrl}/api/auth/verify-otp`,
        {
          email,
          OTP,
        },
        { withCredentials: true },
      );

      console.log(result);
      setStep(3);
    } catch (error) {
      console.log(error);
    }
  };

  const handleResetPassword = async (e) => {
    e.preventDefault();

    if (password != confirmPassword) {
      return null
    }

    try {
      const result = await axios.post(
        `${serverUrl}/api/auth/reset-password`,
        {
          email,
          password,
        },
        { withCredentials: true },
      );

      console.log(result);
      
      navigate('/signin')
    } catch (error) {
      console.log(error);
    }
  };

  return (
    <div className="flex w-full items-center justify-center min-h-screen p-4 bg-[#fff9f6]">
      <div className="bg-white rounded-xl shadow-lg w-full max-w-md p-8">
        <div className="flex items-center gap-4">
          <IoIosArrowRoundBack
            size={30}
            className="text-[#ff4d2d] cursor-pointer"
            onClick={() => navigate("/signin")}
          />

          <h1 className="text-2xl font-bold text-center text-[#ff4d2d]">
            Forgot Password
          </h1>
        </div>

        {step == 1 && (
          <div>
            {/* email */}
            <div className="mt-5">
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
                className="w-full px-3 py-2 border rounded-lg border-gray-200 focus:outline-none "
                placeholder="enter your email"
              />
            </div>
            <button
              className={`w-full font-bold rounded-lg py-2 transition duration-200 cursor-pointer bg-[#ff4d2d] text-white hover:bg-[#e64323]`}
              onClick={handleSendOtp}
            >
              Send OTP
            </button>
          </div>
        )}

        {step == 2 && (
          <div>
            {/* email */}
            <div className="mt-5">
              <label
                htmlFor="OTP"
                className="block text-gray-700 font-medium mb-1"
              >
                OTP
              </label>

              <input
                type="text"
                value={OTP}
                onChange={(e) => setOTP(e.target.value)}
                className="w-full px-3 py-2 border rounded-lg border-gray-200 focus:outline-none "
                placeholder="enter 6 digit OPT"
              />
            </div>
            <button
              className={`w-full font-bold rounded-lg py-2 transition duration-200 cursor-pointer bg-[#ff4d2d] text-white hover:bg-[#e64323]`}
              onClick={handleVerifyOtp}
            >
              Verify
            </button>
          </div>
        )}

        {step == 3 && (
          <div>
            {/* password */}
            <div className="mt-5">
              <label
                htmlFor="password"
                className="block text-gray-700 font-medium mb-1"
              >
                New Password
              </label>

              <div className="relative">
                <input
                  type={`${showPassword ? "text" : "password"}`}
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="w-full px-3 py-2 border rounded-lg border-gray-200 focus:outline-none"
                  placeholder="enter new password"
                />
                <button
                  className="absolute right-3 top-3 text-gray-500 cursor-pointer"
                  onClick={() => setShowPassword((last) => !last)}
                >
                  {showPassword ? <FaRegEye /> : <FaRegEyeSlash />}
                </button>
              </div>
            </div>
            {/* confirm password */}

            <div className="mt-5">
              <label
                htmlFor="confirmPassword"
                className="block text-gray-700 font-medium mb-1"
              >
                Confirm Password
              </label>

              <div className="relative">
                <input
                  type={`${showPassword1 ? "text" : "password"}`}
                  value={confirmPassword}
                  onChange={(e) => setConfirmPassword(e.target.value)}
                  className="w-full px-3 py-2 border rounded-lg border-gray-200 focus:outline-none"
                  placeholder="confrim password"
                />
                <button
                  className="absolute right-3 top-3 text-gray-500 cursor-pointer"
                  onClick={() => setShowPassword1((last) => !last)}
                >
                  {showPassword1 ? <FaRegEye /> : <FaRegEyeSlash />}
                </button>
              </div>
            </div>

            <button
              className={`w-full font-bold rounded-lg py-2 transition duration-200 cursor-pointer bg-[#ff4d2d] text-white hover:bg-[#e64323]`}
              onClick={handleResetPassword}
            >
              Resset Password
            </button>
          </div>
        )}
      </div>
    </div>
  );
};

export default ForgotPassword;
