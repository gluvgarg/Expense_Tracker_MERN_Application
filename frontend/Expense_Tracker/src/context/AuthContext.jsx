import React from 'react'
import { useEffect } from 'react';
import { useState } from 'react';
import { useContext , createContext } from 'react'

const AuthContext = createContext();

export const useAuth = ()=>{
  const context  = useContext(AuthContext);
  if(!context){
    throw new Error("UseAuth must be used within authProvider.");
  }
  return context;
}

export const AuthProvider = ({children}) => {

  const [user,setUser] = useState(null);
  const [isAuthenticated, setIsAuthenticated] = useState(false);

  useEffect(()=>{
    checkAuthStatus();
  },[]);

  const checkAuthStatus = async ()=>{
     try{
      const token = localStorage.getItem("token");
    const userstr = localStorage.getItem("user");

    if(token && userstr){
      const userData = JSON.parse(userstr);
      setUser(userData);
      setIsAuthenticated(true);
    }
     }catch(error){
      console.error("Unable to check auth status");
      logout();
     }
  }

  const login = (token , userData) =>{ 
    localStorage.setItem("token",token);
    localStorage.setItem("user",JSON.stringify(userData));

    setUser(userData);
    setIsAuthenticated(true);
  }

  const logout = ()=>{
    localStorage.removeItem("token");
    localStorage.removeItem("user");

    setUser(null);
    setIsAuthenticated(false);
    window.location.href = "/";
  }

  const value = {
    user,
    isAuthenticated,
    checkAuthStatus,
    login,
    logout
  }


  return (
     <AuthContext.Provider value = {value}>
      {children}
     </AuthContext.Provider>
  )
}
 