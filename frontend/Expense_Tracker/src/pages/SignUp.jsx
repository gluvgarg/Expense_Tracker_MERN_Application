import React, { useState } from "react";
import { useNavigate } from "react-router-dom"; 
import { useAuth } from "../context/AuthContext";
import API from "../utils/api";

import {
  User,
  Mail,
  Lock,
  ArrowRight,
  Wallet,
  ShieldCheck,
  TrendingUp,
} from "lucide-react";

const SignUp = () => {
  const { login } = useAuth();

  const navigate = useNavigate();

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");

  const handleonsubmit = async () => {
    if (name && email && password && confirmPassword) {
      if (password === confirmPassword) {
        try {
          const response = await API.post(
            "/api/auth/register",
              {
              username: name,
              email,
              password,
              }
          );

          const data = response.data.user;
          const token = response.data.token;

          login(token, data);

          navigate("/dashboard");
        } catch (error) {
          console.log(error.response.data);
        }
      } else {
        alert("Password does not match!!");
      }
    } else {
      alert("Enter all values !!");
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-emerald-50 via-white to-teal-50 overflow-hidden">

      {/* Header */}
      <header className="w-full sticky top-0 z-50 backdrop-blur-xl bg-white/70 border-b border-gray-200 shadow-sm">

        <nav className="max-w-7xl mx-auto px-8 py-4 flex items-center justify-between">

          {/* Logo */}
          <div
            onClick={() => navigate("/")}
            className="flex items-center gap-3 cursor-pointer"
          >
            <div className="w-11 h-11 rounded-2xl bg-gradient-to-br from-emerald-500 to-teal-500 flex items-center justify-center shadow-lg">
              <Wallet className="text-white w-6 h-6" />
            </div>

            <div>
              <h1 className="text-2xl font-bold text-gray-800 leading-none">
                ExpenseTracker
              </h1>

              <p className="text-sm text-gray-500">
                Smart Finance Platform
              </p>
            </div>
          </div>

          {/* Right Side */}
          <div className="flex items-center gap-4">

            <button
              onClick={() => navigate("/")}
              className="px-5 py-2.5 rounded-xl border border-gray-300 text-gray-700 hover:bg-gray-100 hover:text-emerald-600 transition-all duration-300 font-medium"
            >
              Home
            </button>

            <button
              onClick={() => navigate("/login")}
              className="px-5 py-2.5 rounded-xl bg-emerald-500 text-white hover:bg-emerald-600 transition-all duration-300 shadow-lg hover:scale-105 font-medium"
            >
              Login
            </button>

          </div>
        </nav>
      </header>

      {/* Main Section */}
      <div className="max-w-7xl mx-auto px-6 lg:px-8 py-16 grid lg:grid-cols-2 gap-16 items-center">

        {/* Left Side */}
        <div>

          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-emerald-100 text-emerald-700 font-medium mb-8">
            <ShieldCheck className="w-4 h-4" />
            Secure Registration
          </div>

          <h1 className="text-5xl lg:text-6xl font-bold text-gray-800 leading-tight">
            Start Managing Your
            <span className="block text-emerald-600 mt-2">
              Expenses Smarter
            </span>
          </h1>

          <p className="text-lg text-gray-600 leading-relaxed mt-8 max-w-2xl">
            Create your account and take control of your income, expenses,
            savings, and financial growth with a beautiful modern dashboard.
          </p>

          {/* Features */}
          <div className="grid sm:grid-cols-2 gap-5 mt-12">

            <div className="bg-white/70 backdrop-blur-lg border border-white rounded-3xl p-6 shadow-lg">

              <div className="w-14 h-14 rounded-2xl bg-emerald-100 flex items-center justify-center mb-5">
                <TrendingUp className="text-emerald-600 w-7 h-7" />
              </div>

              <h3 className="text-xl font-bold text-gray-800">
                Financial Insights
              </h3>

              <p className="text-gray-500 mt-3">
                Understand your spending and saving habits visually.
              </p>
            </div>

            <div className="bg-white/70 backdrop-blur-lg border border-white rounded-3xl p-6 shadow-lg">

              <div className="w-14 h-14 rounded-2xl bg-teal-100 flex items-center justify-center mb-5">
                <ShieldCheck className="text-teal-600 w-7 h-7" />
              </div>

              <h3 className="text-xl font-bold text-gray-800">
                Secure System
              </h3>

              <p className="text-gray-500 mt-3">
                JWT authentication with protected routes and safe access.
              </p>
            </div>

          </div>
        </div>

        {/* Signup Card */}
        <div className="relative">

          {/* Blur Background */}
          <div className="absolute -top-10 -left-10 w-72 h-72 bg-emerald-300 opacity-20 blur-3xl rounded-full"></div>

          <div className="absolute -bottom-10 -right-10 w-72 h-72 bg-teal-300 opacity-20 blur-3xl rounded-full"></div>

          {/* Card */}
          <div className="relative bg-white/70 backdrop-blur-2xl border border-white rounded-[2rem] shadow-2xl p-10">

            <div className="text-center mb-10">

              <div className="w-20 h-20 rounded-3xl bg-gradient-to-br from-emerald-500 to-teal-500 flex items-center justify-center mx-auto shadow-xl">
                <Wallet className="text-white w-10 h-10" />
              </div>

              <h2 className="text-4xl font-bold text-gray-800 mt-6">
                Create Account
              </h2>

              <p className="text-gray-500 mt-3">
                Join and start tracking your finances today
              </p>
            </div>

            {/* Full Name */}
            <div className="mb-5">

              <label className="text-gray-700 font-semibold mb-3 block">
                Full Name
              </label>

              <div className="flex items-center gap-3 border border-gray-200 rounded-2xl px-5 py-4 bg-white focus-within:border-emerald-500 transition-all duration-300">

                <User className="text-gray-400 w-5 h-5" />

                <input
                  className="w-full outline-none bg-transparent"
                  type="text"
                  value={name}
                  placeholder="Enter your full name"
                  onChange={(e) => setName(e.target.value)}
                />
              </div>
            </div>

            {/* Email */}
            <div className="mb-5">

              <label className="text-gray-700 font-semibold mb-3 block">
                Email Address
              </label>

              <div className="flex items-center gap-3 border border-gray-200 rounded-2xl px-5 py-4 bg-white focus-within:border-emerald-500 transition-all duration-300">

                <Mail className="text-gray-400 w-5 h-5" />

                <input
                  className="w-full outline-none bg-transparent"
                  type="email"
                  value={email}
                  placeholder="Enter your email"
                  onChange={(e) => setEmail(e.target.value)}
                />
              </div>
            </div>

            {/* Password */}
            <div className="mb-5">

              <label className="text-gray-700 font-semibold mb-3 block">
                Create Password
              </label>

              <div className="flex items-center gap-3 border border-gray-200 rounded-2xl px-5 py-4 bg-white focus-within:border-emerald-500 transition-all duration-300">

                <Lock className="text-gray-400 w-5 h-5" />

                <input
                  className="w-full outline-none bg-transparent"
                  type="password"
                  value={password}
                  placeholder="Create password"
                  onChange={(e) => setPassword(e.target.value)}
                />
              </div>
            </div>

            {/* Confirm Password */}
            <div>

              <label className="text-gray-700 font-semibold mb-3 block">
                Confirm Password
              </label>

              <div className="flex items-center gap-3 border border-gray-200 rounded-2xl px-5 py-4 bg-white focus-within:border-emerald-500 transition-all duration-300">

                <Lock className="text-gray-400 w-5 h-5" />

                <input
                  className="w-full outline-none bg-transparent"
                  type="password"
                  value={confirmPassword}
                  placeholder="Confirm password"
                  onChange={(e) => setConfirmPassword(e.target.value)}
                />
              </div>
            </div>

            {/* Button */}
            <button
              onClick={handleonsubmit}
              className="group w-full mt-8 bg-gradient-to-r from-emerald-500 to-teal-500 hover:from-emerald-600 hover:to-teal-600 text-white py-4 rounded-2xl font-semibold transition-all duration-300 shadow-2xl hover:scale-[1.02] flex items-center justify-center gap-3"
            >
              Create Account

              <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-all duration-300" />
            </button>

            {/* Footer */}
            <div className="mt-8 text-center">

              <p className="text-gray-600">
                Already have an account?{" "}

                <button
                  className="text-emerald-600 font-semibold hover:underline"
                  onClick={() => navigate("/login")}
                >
                  Login
                </button>
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default SignUp;