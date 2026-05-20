import React from "react";
import { Navigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import { Outlet } from "react-router-dom";

const ProtectedRoute = () => {

  const { isAuthenticated } = useAuth();

  return isAuthenticated ? <Outlet/> : <Navigate to="/login"/>
};

export default ProtectedRoute;