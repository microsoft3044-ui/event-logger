"use client";

import { useState } from "react";

export default function Home() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [error, setError] = useState("");

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();

    // Accept ANY email and password, just check if empty
    if (!email || !password) {
      setError("Please enter email and password");
      return;
    }

    setError("");
    setIsLoggedIn(true);
  };

  const handleLogout = () => {
    setIsLoggedIn(false);
    setEmail("");
    setPassword("");
  };

  // WELCOME PAGE - After Login
  if (isLoggedIn) {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center bg-gradient-to-br from-slate-950 to-blue-900 text-white p-6">
        <h1 className="text-5xl font-bold mb-4 text-center">
          Welcome to my website
        </h1>
        <p className="text-lg mb-2">You logged in successfully!</p>
        <p className="bg-white/20 px-4 py-2 rounded-full mb-8">
          Logged in as: {email}
        </p>

        <button
          onClick={handleLogout}
          className="bg-gradient-to-r from-slate-950 to-blue-900 text-slate-400 font-bold px-8 py-3 rounded-full hover:bg-gray-900"
        >
          Logout
        </button>
      </div>
    );
  }

  // LOGIN PAGE - Before Login
  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-tr from-slate-950 to-slate-800 p-4">
      <form
        onSubmit={handleLogin}
        className="bg-gradient-to-tl from-slate-950 to-slate-800 w-full max-w-md p-8 rounded-2xl shadow-lg"
      >
        <h1 className="text-3xl font-bold text-center text-white mb-2">Login</h1>
        <p className="text-gray-500 text-center mb-6">
          Enter any email and password to continue
        </p>

        {error && (
          <p className="bg-red-100 text-red-600 text-sm p-3 rounded-lg mb-4 text-center">
            {error}
          </p>
        )}

        <label className="block mb-2 font-semibold text-white">Email</label>
        <input
          type="email"
          placeholder="example@gmail.com"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          className="w-full border border-gray-300 p-3 rounded-lg mb-4 outline-none focus:border-blue-500 text-white"
        />

        <label className="block mb-2 font-semibold text-white">Password</label>
        <input
          type="password"
          placeholder="Enter any password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          className="w-full border border-gray-300 p-3 rounded-lg mb-6 outline-none focus:border-blue-500 text-white"
        />

        <button
          type="submit"
          className="w-full bg-blue-600 text-white font-bold py-3 rounded-lg hover:bg-blue-700"
        >
          Login
        </button>
      </form>
    </div>
  );
}