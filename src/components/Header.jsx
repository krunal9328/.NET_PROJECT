import React from "react";
import { useNavigate } from "react-router-dom";
import {
  Menu,
  Bell,
  Search,
  LogOut,
} from "lucide-react";

const Header = () => {
  const navigate = useNavigate();

  const handleLogout = () => {
    navigate("/login");
  };

  return (
    <nav className="bg-white shadow h-16 flex justify-between items-center px-6">
      <div className="flex items-center gap-4">
        <Menu />
        <h1 className="text-2xl font-bold text-blue-800">
          Student Mentoring System
        </h1>
      </div>

      <div className="flex items-center gap-5">
        <Search />
        <Bell />

        <img
          src="https://i.pravatar.cc/40"
          alt="profile"
          className="rounded-full w-10 h-10"
        />

        <button
          onClick={handleLogout}
          className="flex items-center gap-2 bg-red-500 hover:bg-red-600 text-white px-4 py-2 rounded-lg transition"
        >
          <LogOut size={18} />
          Logout
        </button>
      </div>
    </nav>
  );
};

export default Header;