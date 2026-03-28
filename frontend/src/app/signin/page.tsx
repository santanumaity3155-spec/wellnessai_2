"use client";

import { useState } from "react";
import { FcGoogle } from "react-icons/fc";
import { FaFacebookF } from "react-icons/fa";

export default function SignIn() {
  const [form, setForm] = useState({
    email: "",
    password: "",
  });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    console.log(form);
  };

  return (
    <div className="relative min-h-screen flex items-center justify-center overflow-hidden">

      {/* 🌈 BACKGROUND GRADIENT */}
      <div className="absolute inset-0 bg-gradient-to-br from-[#cfe9f1] via-[#a8d8e8] to-[#7fc7d9]" />

      {/* 🌊 WAVE BACKGROUND */}
      <div className="absolute inset-0">
        <svg className="absolute bottom-0 w-full" viewBox="0 0 1440 320">
          <path
            fill="#4fb3c8"
            fillOpacity="0.6"
            d="M0,224L80,218C160,213,320,203,480,192C640,181,800,171,960,176C1120,181,1280,203,1360,213L1440,224V320H0Z"
          />
        </svg>

        <svg className="absolute bottom-0 w-full" viewBox="0 0 1440 320">
          <path
            fill="#76c9d4"
            fillOpacity="0.5"
            d="M0,256L80,240C160,224,320,192,480,186C640,181,800,203,960,208C1120,213,1280,203,1360,197L1440,192V320H0Z"
          />
        </svg>

        <svg className="absolute bottom-0 w-full" viewBox="0 0 1440 320">
          <path
            fill="#ffffff"
            fillOpacity="0.7"
            d="M0,288L80,272C160,256,320,224,480,213C640,203,800,213,960,224C1120,235,1280,245,1360,250L1440,256V320H0Z"
          />
        </svg>
      </div>

      {/* 🔷 SIGN IN CARD */}
      <div className="relative z-10 w-full max-w-md bg-white/30 backdrop-blur-md border border-white/40 rounded-3xl shadow-xl p-8">

        {/* HEADER */}
        <h1 className="text-3xl font-bold text-center text-[#1b3c73] mb-2">
          Welcome Back
        </h1>
        <p className="text-center text-gray-600 mb-6">
          Continue your wellness journey 🌿
        </p>

        {/* FORM */}
        <form onSubmit={handleSubmit} className="space-y-5">

          <div>
            <label className="text-sm text-gray-700">Email</label>
            <input
              type="email"
              name="email"
              placeholder="Enter your email"
              onChange={handleChange}
              className="w-full mt-1 px-4 py-3 rounded-xl bg-white/80 border border-gray-200 outline-none focus:ring-2 focus:ring-teal-400"
              required
            />
          </div>

          <div>
            <label className="text-sm text-gray-700">Password</label>
            <input
              type="password"
              name="password"
              placeholder="Enter your password"
              onChange={handleChange}
              className="w-full mt-1 px-4 py-3 rounded-xl bg-white/80 border border-gray-200 outline-none focus:ring-2 focus:ring-teal-400"
              required
            />
          </div>

          {/* Forgot Password */}
          <div className="text-right text-sm text-gray-600 hover:underline cursor-pointer">
            Forgot Password?
          </div>

          {/* BUTTON */}
          <button
            type="submit"
            className="w-full py-3 rounded-xl bg-teal-600 text-white font-semibold hover:bg-teal-700 transition"
          >
            Sign In
          </button>
        </form>

        {/* DIVIDER */}
        <div className="flex items-center my-6">
          <div className="flex-1 h-px bg-gray-300"></div>
          <span className="px-3 text-sm text-gray-500">or continue with</span>
          <div className="flex-1 h-px bg-gray-300"></div>
        </div>

        {/* SOCIAL LOGIN */}
        <div className="flex gap-4">
          <button className="flex-1 flex items-center justify-center gap-2 py-2 rounded-xl bg-white border border-gray-200 hover:bg-gray-50">
            <FcGoogle size={20} />
            Google
          </button>

          <button className="flex-1 flex items-center justify-center gap-2 py-2 rounded-xl bg-white border border-gray-200 hover:bg-gray-50">
            <FaFacebookF className="text-blue-600" size={18} />
            Facebook
          </button>
        </div>

        {/* FOOTER */}
        <p className="text-center text-sm text-gray-600 mt-6">
          Don’t have an account?{" "}
          <span className="text-teal-600 cursor-pointer hover:underline">
            Sign Up
          </span>
        </p>
      </div>
    </div>
  );
}