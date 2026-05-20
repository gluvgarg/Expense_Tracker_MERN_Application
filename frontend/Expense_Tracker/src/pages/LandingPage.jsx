import React from "react";
import { Link } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import Header from "../components/Header";

import {
  ArrowRight,
  Wallet,
  TrendingUp,
  ShieldCheck,
  PieChart,
} from "lucide-react";

const LandingPage = () => {
  const { isAuthenticated } = useAuth();

  return (
    <div className="min-h-screen bg-gradient-to-br from-emerald-50 via-white to-teal-50 text-gray-800 overflow-hidden">

      <Header />

      {/* Hero Section */}
      <section className="max-w-7xl mx-auto px-6 lg:px-8 py-20 grid lg:grid-cols-2 gap-16 items-center">

        {/* Left Content */}
        <div>

          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-emerald-100 text-emerald-700 font-medium mb-8 shadow-sm">
            <Wallet className="w-4 h-4" />
            Smart Expense Tracking Platform
          </div>

          <h1 className="text-5xl lg:text-7xl font-bold leading-tight mb-8">
            Manage Your
            <span className="block text-emerald-600">
              Money Smarter
            </span>
          </h1>

          <p className="text-lg text-gray-600 leading-relaxed max-w-2xl mb-10">
            Track expenses, monitor spending habits, visualize financial
            insights, and manage your personal finances with a modern and secure
            expense tracking platform.
          </p>

          {/* CTA Buttons */}
          {isAuthenticated ? (
            <div className="flex flex-wrap gap-5">

              <Link
                to="/dashboard"
                className="group flex items-center gap-3 px-8 py-4 rounded-2xl bg-emerald-500 text-white font-semibold hover:bg-emerald-600 transition-all duration-300 shadow-2xl hover:scale-105"
              >
                Go To Dashboard

                <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-all duration-300" />
              </Link>

              <Link
                to="/transactions"
                className="px-8 py-4 rounded-2xl border border-gray-300 bg-white hover:bg-gray-50 transition-all duration-300 font-semibold"
              >
                View Transactions
              </Link>

            </div>
          ) : (
            <div className="flex flex-wrap gap-5">

              <Link
                to="/signup"
                className="group flex items-center gap-3 px-8 py-4 rounded-2xl bg-emerald-500 text-white font-semibold hover:bg-emerald-600 transition-all duration-300 shadow-2xl hover:scale-105"
              >
                Get Started Free

                <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-all duration-300" />
              </Link>

              <Link
                to="/login"
                className="px-8 py-4 rounded-2xl border border-gray-300 bg-white hover:bg-gray-50 transition-all duration-300 font-semibold"
              >
                Login
              </Link>

            </div>
          )}

          {/* Features */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-5 mt-16">

            <div className="bg-white/70 backdrop-blur-lg border border-white rounded-2xl p-5 shadow-lg">
              <TrendingUp className="text-emerald-500 mb-3 w-8 h-8" />

              <h3 className="font-bold text-lg mb-2">
                Analytics
              </h3>

              <p className="text-gray-500 text-sm">
                Track income and expenses with beautiful charts.
              </p>
            </div>

            <div className="bg-white/70 backdrop-blur-lg border border-white rounded-2xl p-5 shadow-lg">
              <ShieldCheck className="text-emerald-500 mb-3 w-8 h-8" />

              <h3 className="font-bold text-lg mb-2">
                Secure
              </h3>

              <p className="text-gray-500 text-sm">
                Protected authentication and secure data handling.
              </p>
            </div>

            <div className="bg-white/70 backdrop-blur-lg border border-white rounded-2xl p-5 shadow-lg">
              <PieChart className="text-emerald-500 mb-3 w-8 h-8" />

              <h3 className="font-bold text-lg mb-2">
                Insights
              </h3>

              <p className="text-gray-500 text-sm">
                Understand your spending patterns smarter.
              </p>
            </div>

          </div>
        </div>

        {/* Right UI Mockup */}
        <div className="relative">

          {/* Background Blur */}
          <div className="absolute top-0 left-0 w-72 h-72 bg-emerald-300 opacity-20 blur-3xl rounded-full"></div>

          <div className="absolute bottom-0 right-0 w-72 h-72 bg-teal-300 opacity-20 blur-3xl rounded-full"></div>

          {/* Main Card */}
          <div className="relative bg-white/70 backdrop-blur-xl border border-white rounded-[2rem] shadow-2xl p-8">

            {/* Top */}
            <div className="flex items-center justify-between mb-10">

              <div>
                <p className="text-gray-500 text-sm">
                  Total Balance
                </p>

                <h1 className="text-5xl font-bold mt-2">
                  ₹45,250
                </h1>
              </div>

              <div className="w-16 h-16 rounded-3xl bg-gradient-to-br from-emerald-500 to-teal-500 flex items-center justify-center shadow-xl">
                <Wallet className="text-white w-8 h-8" />
              </div>
            </div>

            {/* Income Expense Cards */}
            <div className="grid grid-cols-2 gap-5 mb-8">

              <div className="bg-emerald-50 border border-emerald-100 rounded-2xl p-5">
                <p className="text-sm text-gray-500 mb-2">
                  Income
                </p>

                <h2 className="text-3xl font-bold text-emerald-600">
                  +₹72K
                </h2>
              </div>

              <div className="bg-red-50 border border-red-100 rounded-2xl p-5">
                <p className="text-sm text-gray-500 mb-2">
                  Expense
                </p>

                <h2 className="text-3xl font-bold text-red-500">
                  -₹26K
                </h2>
              </div>

            </div>

            {/* Recent Transactions */}
            <div>

              <div className="flex items-center justify-between mb-5">
                <h3 className="text-xl font-bold">
                  Recent Transactions
                </h3>

                <span className="text-sm text-emerald-600 font-medium">
                  View All
                </span>
              </div>

              <div className="space-y-4">

                <div className="flex items-center justify-between bg-gray-50 rounded-2xl p-4">
                  <div>
                    <h4 className="font-semibold">
                      Spotify Premium
                    </h4>

                    <p className="text-sm text-gray-500">
                      Entertainment
                    </p>
                  </div>

                  <span className="font-bold text-red-500">
                    -₹119
                  </span>
                </div>

                <div className="flex items-center justify-between bg-gray-50 rounded-2xl p-4">
                  <div>
                    <h4 className="font-semibold">
                      Freelance Payment
                    </h4>

                    <p className="text-sm text-gray-500">
                      Income
                    </p>
                  </div>

                  <span className="font-bold text-emerald-500">
                    +₹12,000
                  </span>
                </div>

                <div className="flex items-center justify-between bg-gray-50 rounded-2xl p-4">
                  <div>
                    <h4 className="font-semibold">
                      Food Order
                    </h4>

                    <p className="text-sm text-gray-500">
                      Lifestyle
                    </p>
                  </div>

                  <span className="font-bold text-red-500">
                    -₹420
                  </span>
                </div>

              </div>
            </div>
          </div>
        </div>

      </section>
    </div>
  );
};

export default LandingPage;