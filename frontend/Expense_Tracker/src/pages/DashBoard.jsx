import React from "react";
import Header from "../components/Header";
import { useAuth } from "../context/AuthContext";
import { useNavigate } from "react-router-dom"; 
import API from "../utils/api";
import { useEffect, useState } from "react";

import {
  Wallet,
  TrendingUp,
  TrendingDown,
  CreditCard,
  ArrowUpRight,
  ArrowDownRight,
  PiggyBank,
} from "lucide-react";

const DashBoard = () => {
  const navigate = useNavigate();
  const { user } = useAuth();

  const [expenses, setExpenses] = useState([]);

  const [totalExpense, setTotalExpense] = useState(0);

  const token = localStorage.getItem("token");

  const fetchExpenses = async () => {

  try{

    const response = await API.get(
  "/api/expense/",
  {
    headers:{
      Authorization:`Bearer ${token}`
    }
  }
);

    setExpenses(response.data.expenses);

    // CALCULATE TOTAL

    const total = response.data.expenses.reduce(
      (acc,curr)=> acc + curr.amount,
      0
    );

    setTotalExpense(total);

  }
  catch(error){
    console.log(error);
  }
}

useEffect(()=>{
  fetchExpenses();
},[]);

  return (
    <div className="min-h-screen bg-gradient-to-br from-emerald-50 via-white to-teal-50">

      <Header />

      <div className="max-w-7xl mx-auto px-6 lg:px-8 py-10">

        {/* Welcome Banner */}
        <div className="relative overflow-hidden bg-gradient-to-r from-emerald-500 to-teal-500 rounded-[2rem] p-10 shadow-2xl text-white">

          <div className="absolute top-0 right-0 w-72 h-72 bg-white/10 rounded-full blur-3xl"></div>

          <div className="relative z-10">

            <p className="text-emerald-100 text-lg">
              Welcome Back 👋
            </p>

            <h1 className="text-5xl font-bold mt-3">
              {user?.username}
            </h1>

            <p className="text-emerald-100 mt-5 text-lg max-w-2xl leading-relaxed">
              Take control of your finances, track expenses, monitor income,
              and build smarter financial habits with your personalized
              expense dashboard.
            </p>

            <button className="mt-8 px-7 py-3 bg-white text-emerald-600 rounded-2xl font-semibold hover:scale-105 transition-all duration-300 shadow-lg" onClick={()=>navigate('/transactions')}>
              Add New Transaction
            </button>

          </div>
        </div>

        {/* Stats Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-8 mt-10">

          {/* Balance */}
          <div className="bg-white rounded-3xl p-7 shadow-lg border border-gray-100 hover:-translate-y-1 transition-all duration-300">

            <div className="flex items-center justify-between">

              <div>
                <p className="text-gray-500 text-sm">
                  Total Balance
                </p>

                <h2 className="text-4xl font-bold text-gray-800 mt-3">
                  ₹45,250
                </h2>
              </div>

              <div className="w-16 h-16 rounded-2xl bg-emerald-100 flex items-center justify-center">
                <Wallet className="text-emerald-600 w-8 h-8" />
              </div>

            </div>

            <div className="flex items-center gap-2 mt-6 text-emerald-600 font-medium">
              <ArrowUpRight size={18} />
              +12% this month
            </div>
          </div>

          {/* Income */}
          <div className="bg-white rounded-3xl p-7 shadow-lg border border-gray-100 hover:-translate-y-1 transition-all duration-300">

            <div className="flex items-center justify-between">

              <div>
                <p className="text-gray-500 text-sm">
                  Total Income
                </p>

                <h2 className="text-4xl font-bold text-gray-800 mt-3">
                  ₹72,000
                </h2>
              </div>

              <div className="w-16 h-16 rounded-2xl bg-blue-100 flex items-center justify-center">
                <TrendingUp className="text-blue-600 w-8 h-8" />
              </div>

            </div>

            <div className="flex items-center gap-2 mt-6 text-blue-600 font-medium">
              <ArrowUpRight size={18} />
              +8% this month
            </div>
          </div>

          {/* Expense */}
          <div className="bg-white rounded-3xl p-7 shadow-lg border border-gray-100 hover:-translate-y-1 transition-all duration-300">

            <div className="flex items-center justify-between">

              <div>
                <p className="text-gray-500 text-sm">
                  Total Expense
                </p>

                <h2 className="text-4xl font-bold text-gray-800 mt-3">
                  ₹{totalExpense}
                </h2>
              </div>

              <div className="w-16 h-16 rounded-2xl bg-red-100 flex items-center justify-center">
                <TrendingDown className="text-red-500 w-8 h-8" />
              </div>

            </div>

            <div className="flex items-center gap-2 mt-6 text-red-500 font-medium">
              <ArrowDownRight size={18} />
              +5% this month
            </div>
          </div>

          {/* Savings */}
          <div className="bg-white rounded-3xl p-7 shadow-lg border border-gray-100 hover:-translate-y-1 transition-all duration-300">

            <div className="flex items-center justify-between">

              <div>
                <p className="text-gray-500 text-sm">
                  Savings
                </p>

                <h2 className="text-4xl font-bold text-gray-800 mt-3">
                  ₹18,500
                </h2>
              </div>

              <div className="w-16 h-16 rounded-2xl bg-yellow-100 flex items-center justify-center">
                <PiggyBank className="text-yellow-600 w-8 h-8" />
              </div>

            </div>

            <div className="flex items-center gap-2 mt-6 text-yellow-600 font-medium">
              <ArrowUpRight size={18} />
              Growing steadily
            </div>
          </div>

        </div>

        {/* Bottom Section */}
        <div className="grid grid-cols-1 xl:grid-cols-3 gap-8 mt-10">

          {/* Recent Transactions */}
          <div className="xl:col-span-2 bg-white rounded-[2rem] p-8 shadow-lg border border-gray-100">

            <div className="flex items-center justify-between mb-8">

              <div>
                <h2 className="text-3xl font-bold text-gray-800">
                  Recent Transactions
                </h2>

                <p className="text-gray-500 mt-2">
                  Your latest financial activity
                </p>
              </div>

              <button onClick={()=>navigate("/transactions")} className="px-5 py-2 rounded-xl bg-emerald-500 text-white hover:bg-emerald-600 transition-all duration-300">
                View All
              </button>

            </div>

             <div className="space-y-5">

{
  expenses.slice(0,3).map((expense)=>(

    <div
      key={expense._id}
      className="flex items-center justify-between bg-gray-50 rounded-2xl p-5 hover:bg-gray-100 transition-all duration-300"
    >

      <div className="flex items-center gap-4">

        <div className="w-14 h-14 rounded-2xl bg-red-100 flex items-center justify-center">
          <CreditCard className="text-red-500" />
        </div>

        <div>

          <h3 className="font-semibold text-lg">
            {expense.title}
          </h3>

          <p className="text-gray-500 text-sm">
            {expense.category}
          </p>

        </div>
      </div>

      <span className="text-red-500 font-bold text-xl">
        ₹{expense.amount}
      </span>

    </div>

  ))
}

</div>
          </div>

          {/* Right Side Card */}
          <div className="bg-white rounded-[2rem] p-8 shadow-lg border border-gray-100">

            <h2 className="text-3xl font-bold text-gray-800">
              Financial Goal
            </h2>

            <p className="text-gray-500 mt-3">
              Track your monthly savings progress.
            </p>

            {/* Progress */}
            <div className="mt-10">

              <div className="flex items-center justify-between mb-3">
                <span className="font-medium text-gray-700">
                  ₹18,500 Saved
                </span>

                <span className="text-emerald-600 font-bold">
                  74%
                </span>
              </div>

              <div className="w-full h-4 bg-gray-200 rounded-full overflow-hidden">

                <div className="w-[74%] h-full bg-gradient-to-r from-emerald-500 to-teal-500 rounded-full"></div>

              </div>

              <p className="text-gray-500 mt-4">
                You are very close to reaching your monthly savings target.
              </p>

            </div>

            {/* Mini Stats */}
            <div className="mt-10 space-y-5">

              <div className="bg-emerald-50 rounded-2xl p-5 border border-emerald-100">

                <h3 className="font-semibold text-lg text-gray-800">
                  Smart Insight
                </h3>

                <p className="text-gray-600 mt-2">
                  Your entertainment expenses increased by 12% this week.
                </p>
              </div>

              <div className="bg-blue-50 rounded-2xl p-5 border border-blue-100">

                <h3 className="font-semibold text-lg text-gray-800">
                  Budget Tip
                </h3>

                <p className="text-gray-600 mt-2">
                  Try reducing food delivery expenses to improve savings.
                </p>
              </div>

            </div>
          </div>

        </div>
      </div>
    </div>
  );
};

export default DashBoard;