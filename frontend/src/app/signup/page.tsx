"use client";

import { useState } from "react";
import { FaFacebookF } from "react-icons/fa";
import { FcGoogle } from "react-icons/fc";

export default function SignUp() {
  const [form, setForm] = useState({
    name: "",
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
    <div className="relative min-h-screen flex items-center justify-center overflow-hidden bg-gradient-to-br from-teal-50 via-teal-100 to-teal-200 px-4">

      {/* 🌊 WAVE BACKGROUND */}
      <div className="absolute bottom-0 w-full z-0">
        <svg viewBox="0 0 1440 320" className="w-full">
          <path
            fill="#14b8a6"
            fillOpacity="0.25"
            d="M0,224L80,218.7C160,213,320,203,480,186.7C640,171,800,149,960,149.3C1120,149,1280,171,1360,181.3L1440,192V320H0Z"
          ></path>
          <path
            fill="#14b8a6"
            fillOpacity="0.15"
            d="M0,256L80,240C160,224,320,192,480,181.3C640,171,800,181,960,192C1120,203,1280,213,1360,218.7L1440,224V320H0Z"
          ></path>
        </svg>
      </div>

      {/* MAIN CARD */}
      <div className="relative z-10 w-full max-w-md bg-white rounded-3xl shadow-xl p-8">

        {/* HEADER */}
        <h1 className="text-3xl font-bold text-center text-teal-700 mb-2">
          Create Account
        </h1>
        <p className="text-center text-gray-500 mb-6">
          Start your wellness journey 🌿
        </p>

        {/* FORM */}
        <form onSubmit={handleSubmit} className="space-y-5">

          <div>
            <label className="text-sm text-gray-600">Full Name</label>
            <input
              type="text"
              name="name"
              placeholder="Enter your name"
              onChange={handleChange}
              className="w-full mt-1 px-4 py-3 rounded-xl border border-gray-200 focus:ring-2 focus:ring-teal-400 outline-none"
              required
            />
          </div>

          <div>
            <label className="text-sm text-gray-600">Email</label>
            <input
              type="email"
              name="email"
              placeholder="Enter your email"
              onChange={handleChange}
              className="w-full mt-1 px-4 py-3 rounded-xl border border-gray-200 focus:ring-2 focus:ring-teal-400 outline-none"
              required
            />
          </div>

          <div>
            <label className="text-sm text-gray-600">Password</label>
            <input
              type="password"
              name="password"
              placeholder="Create a password"
              onChange={handleChange}
              className="w-full mt-1 px-4 py-3 rounded-xl border border-gray-200 focus:ring-2 focus:ring-teal-400 outline-none"
              required
            />
          </div>

          <button
            type="submit"
            className="w-full py-3 rounded-xl bg-teal-600 text-white font-semibold hover:bg-teal-700 transition"
          >
            Sign Up
          </button>
        </form>
{/* DIVIDER */}
<div className="flex items-center my-6">
  <div className="flex-1 h-px bg-gray-200"></div>
  <span className="px-3 text-sm text-gray-400">or continue with</span>
  <div className="flex-1 h-px bg-gray-200"></div>
</div>

{/* SOCIAL BUTTONS */}
<div className="flex gap-4">
  {/* Google */}
  <button
    type="button"
    className="flex-1 flex items-center justify-center gap-2 py-2 rounded-xl border border-gray-200 bg-white hover:bg-gray-50 transition"
  >
    <FcGoogle size={20} />
    <span className="text-sm font-medium">Google</span>
  </button>

  {/* Facebook */}
  <button
    type="button"
    className="flex-1 flex items-center justify-center gap-2 py-2 rounded-xl border border-gray-200 bg-white hover:bg-gray-50 transition"
  >
    <FaFacebookF className="text-blue-600" size={18} />
    <span className="text-sm font-medium">Facebook</span>
  </button>
</div>
        {/* FOOTER */}
        <p className="text-center text-sm text-gray-500 mt-6">
          Already have an account?{" "}
          <span className="text-teal-600 cursor-pointer hover:underline">
            Sign In
          </span>
        </p>
      </div>
    </div>
  );
}