import React, { useState } from "react";
import { Routes, Route } from "react-router-dom";

import Login from "./components/Auth/Login";
import Register from "./components/Auth/Register";
import AdminDashboard from "./components/Dashboard/AdminDashboard";
import StudentDashboard from "./components/Dashboard/StudentDashboard";
import ManageRoles from "./pages/ManageRole";



const App = () => {
const handleLogin = (email, password) => {
  if (email === "admin@me.com" && password === "123") {
    return "admin";
  }

  if (email === "user@me.com" && password === "123") {
    return "student";
  }

  alert("Invalid Credentials");
  return null;
};

  return (
    
   <Routes>
  <Route path="/" element={<Login handleLogin={handleLogin} />} />
  <Route path="/login" element={<Login handleLogin={handleLogin} />} />
  <Route path="/register" element={<Register />} />
  <Route path="/adminDashboard" element={<AdminDashboard />} />
  <Route path="/studentDashboard" element={<StudentDashboard />} />
    <Route path="/manageRole" element={<ManageRoles />} />
</Routes>
   
  );
};

export default App;