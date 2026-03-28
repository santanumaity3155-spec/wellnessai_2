"use client";

import { useState } from "react";

export default function AccountPage() {
  const [form, setForm] = useState({
    name: "",
    email: "",
    password: "",
    phone: "",
    location: "",
  });

  const handleChange = (e: any) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  return (
    /* 🌈 BACKGROUND FIX */
    <div className="flex min-h-screen bg-gradient-to-r from-cyan-100 to-cyan-200">

      {/* MAIN CONTENT */}
      <div className="flex-1 flex items-center justify-center px-10 py-12">

        {/* CARD */}
        <div className="w-full max-w-5xl bg-white/90 backdrop-blur-md rounded-2xl shadow-xl flex overflow-hidden p-6">

          {/* LEFT FORM */}
          <div className="w-1/2 px-10 py-6 flex flex-col gap-8 justify-center">

            <Input label="USER NAME" name="name" value={form.name} onChange={handleChange} />
            <Input label="E-MAIL" name="email" type="email" value={form.email} onChange={handleChange} />
            <Input label="PASSWORD" name="password" type="password" value={form.password} onChange={handleChange} />
            <Input label="MOBILE NUMBER" name="phone" value={form.phone} onChange={handleChange} />
            <Input label="LOCATION" name="location" value={form.location} onChange={handleChange} />

            <button className="mt-4 w-32 bg-cyan-300 hover:bg-cyan-400 rounded-full py-2 shadow-md transition">
              Edit
            </button>
          </div>

          {/* DIVIDER */}
          <div className="w-[1px] bg-gray-300" />

          {/* RIGHT PROFILE */}
          <div className="w-1/2 flex flex-col items-center justify-center gap-6 px-10 py-6">

            {/* Avatar */}
            <div className="relative">
              <div className="w-36 h-36 rounded-full bg-gray-200 flex items-center justify-center text-5xl border-4 border-cyan-400 shadow-[0_0_20px_#67e8f9]">
                👤
              </div>

              <div className="absolute bottom-2 right-2 bg-white p-2 rounded-full shadow cursor-pointer">
                📷
              </div>
            </div>

            <h2 className="text-xl text-gray-600">Hi,</h2>

            <h1 className="text-3xl font-bold">
              {form.name || "User Name"}
            </h1>

            <button className="mt-6 px-8 py-3 bg-cyan-300 hover:bg-cyan-400 rounded-full shadow-md transition">
              Save & Continue
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

/* 🔹 Input Component */
function Input({ label, name, value, onChange, type = "text" }: any) {
  return (
    <div className="flex flex-col gap-2">
      <label className="text-sm font-medium text-gray-500 tracking-wide">
        {label}
      </label>
      <input
        type={type}
        name={name}
        value={value}
        onChange={onChange}
        className="border-b border-gray-400 focus:outline-none focus:border-cyan-500 py-2 bg-transparent"
      />
    </div>
  );
}