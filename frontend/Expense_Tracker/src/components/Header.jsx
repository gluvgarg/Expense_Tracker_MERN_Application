import React, { useState } from "react";
import {
  LayoutDashboard,
  ReceiptText,
  LogOut,
  LogIn,
  UserPlus,
  Menu,
  X,
  Wallet,
} from "lucide-react";

import { useNavigate, useLocation } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

const Header = () => {
  const { isAuthenticated, logout } = useAuth();

  const navigate = useNavigate();
  const location = useLocation();

  const [menuOpen, setMenuOpen] = useState(false);

  const navLinkClass = (path) =>
    `flex items-center gap-2 px-4 py-2 rounded-xl transition-all duration-300 cursor-pointer
    ${
      location.pathname === path
        ? "bg-emerald-500 text-white shadow-lg"
        : "text-gray-600 hover:bg-gray-100 hover:text-emerald-600"
    }`;

  return (
    <header className="w-full sticky top-0 z-50 bg-white/80 backdrop-blur-xl border-b border-gray-200 shadow-sm">
      
      <nav className="max-w-7xl mx-auto px-6 lg:px-8 py-4 flex items-center justify-between">

        {/* Logo */}
        <div
          onClick={() => navigate("/")}
          className="flex items-center gap-3 cursor-pointer"
        >
          <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-emerald-500 to-teal-500 flex items-center justify-center shadow-lg">
            <Wallet className="text-white w-6 h-6" />
          </div>

          <div>
            <h1 className="text-2xl font-bold text-gray-800 leading-none">
              ExpenseTracker
            </h1>

            <p className="text-sm text-gray-500">
              Smart Finance Manager
            </p>
          </div>
        </div>

        {/* Desktop Navigation */}
        <div className="hidden md:flex items-center gap-4">

          {!isAuthenticated ? (
            <>
              {/* Home */}
              <div
                onClick={() => navigate("/")}
                className={navLinkClass("/")}
              >
                <span className="font-medium">Home</span>
              </div>

              {/* Login */}
              <div
                onClick={() => navigate("/login")}
                className={navLinkClass("/login")}
              >
                <LogIn className="w-5 h-5" />

                <span className="font-medium">
                  Login
                </span>
              </div>

              {/* Signup */}
              <div
                onClick={() => navigate("/signup")}
                className="flex items-center gap-2 px-5 py-2.5 rounded-xl bg-emerald-500 text-white hover:bg-emerald-600 transition-all duration-300 shadow-lg hover:scale-105 cursor-pointer"
              >
                <UserPlus className="w-5 h-5" />

                <span className="font-medium">
                  Get Started
                </span>
              </div>
            </>
          ) : (
            <>
              {/* Dashboard */}
              <div
                onClick={() => navigate("/dashboard")}
                className={navLinkClass("/dashboard")}
              >
                <LayoutDashboard className="w-5 h-5" />

                <span className="font-medium">
                  Dashboard
                </span>
              </div>

              {/* Transactions */}
              <div
                onClick={() => navigate("/transactions")}
                className={navLinkClass("/transactions")}
              >
                <ReceiptText className="w-5 h-5" />

                <span className="font-medium">
                  Transactions
                </span>
              </div>

              {/* Logout */}
              <div
                onClick={logout}
                className="flex items-center gap-2 px-5 py-2.5 rounded-xl bg-red-500 text-white hover:bg-red-600 transition-all duration-300 shadow-lg hover:scale-105 cursor-pointer"
              >
                <LogOut className="w-5 h-5" />

                <span className="font-medium">
                  Logout
                </span>
              </div>
            </>
          )}
        </div>

        {/* Mobile Menu Button */}
        <button
          onClick={() => setMenuOpen(!menuOpen)}
          className="md:hidden text-gray-700"
        >
          {menuOpen ? <X size={28} /> : <Menu size={28} />}
        </button>
      </nav>

      {/* Mobile Menu */}
      {menuOpen && (
        <div className="md:hidden px-6 pb-6 bg-white border-t border-gray-100 shadow-lg">

          <div className="flex flex-col gap-4 mt-4">

            {!isAuthenticated ? (
              <>
                <div
                  onClick={() => {
                    navigate("/");
                    setMenuOpen(false);
                  }}
                  className={navLinkClass("/")}
                >
                  Home
                </div>

                <div
                  onClick={() => {
                    navigate("/login");
                    setMenuOpen(false);
                  }}
                  className={navLinkClass("/login")}
                >
                  <LogIn className="w-5 h-5" />
                  Login
                </div>

                <div
                  onClick={() => {
                    navigate("/signup");
                    setMenuOpen(false);
                  }}
                  className="flex items-center justify-center gap-2 px-5 py-3 rounded-xl bg-emerald-500 text-white hover:bg-emerald-600 transition-all duration-300 shadow-lg"
                >
                  <UserPlus className="w-5 h-5" />
                  Get Started
                </div>
              </>
            ) : (
              <>
                <div
                  onClick={() => {
                    navigate("/dashboard");
                    setMenuOpen(false);
                  }}
                  className={navLinkClass("/dashboard")}
                >
                  <LayoutDashboard className="w-5 h-5" />
                  Dashboard
                </div>

                <div
                  onClick={() => {
                    navigate("/transactions");
                    setMenuOpen(false);
                  }}
                  className={navLinkClass("/transactions")}
                >
                  <ReceiptText className="w-5 h-5" />
                  Transactions
                </div>

                <div
                  onClick={() => {
                    logout();
                    setMenuOpen(false);
                  }}
                  className="flex items-center justify-center gap-2 px-5 py-3 rounded-xl bg-red-500 text-white hover:bg-red-600 transition-all duration-300 shadow-lg"
                >
                  <LogOut className="w-5 h-5" />
                  Logout
                </div>
              </>
            )}
          </div>
        </div>
      )}
    </header>
  );
};

export default Header;