// 
import React from "react";
import { Link } from "react-router-dom";
import Login from "./Login";

function Register() {
  return (
    <div className="min-h-screen bg-linear-to-br from-blue-500 via-indigo-500 to-purple-600 flex items-center justify-center px-4">
      <div className="w-full max-w-md bg-white rounded-2xl shadow-2xl overflow-hidden">

        {/* Header */}
        <div className="bg-linear-to-r from-blue-500 to-blue-900 text-white text-center py-8">
          <h1 className="text-3xl font-bold">Create Account</h1>
          <p className="text-blue-100 mt-2">
            Student Project Management System
          </p>
        </div>

        {/* Form */}
        <div className="p-8">

          <h2 className="text-2xl font-bold text-center text-gray-800">
            Register
          </h2>

          <p className="text-center text-gray-500 mt-2 mb-8">
            Fill in your details to create an account
          </p>

          <form className="space-y-5">

            {/* Full Name */}
            <div>
              <label className="block mb-2 text-sm font-medium text-gray-700">
                Full Name
              </label>

              <input
                type="text"
                placeholder="Enter your full name"
                className="w-full border border-gray-300 rounded-lg px-4 py-3 focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
            </div>

            {/* Email */}
            <div>
              <label className="block mb-2 text-sm font-medium text-gray-700">
                Email Address
              </label>

              <input
                type="email"
                placeholder="Enter your email"
                className="w-full border border-gray-300 rounded-lg px-4 py-3 focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
            </div>

            {/* Password */}
            <div>
              <label className="block mb-2 text-sm font-medium text-gray-700">
                Password
              </label>

              <input
                type="password"
                placeholder="Create a password"
                className="w-full border border-gray-300 rounded-lg px-4 py-3 focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
            </div>

            {/* Confirm Password */}
            <div>
              <label className="block mb-2 text-sm font-medium text-gray-700">
                Confirm Password
              </label>

              <input
                type="password"
                placeholder="Confirm your password"
                className="w-full border border-gray-300 rounded-lg px-4 py-3 focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
            </div>

            {/* Role */}
            <div>
              <label className="block mb-2 text-sm font-medium text-gray-700">
                Register As
              </label>

              <select className="w-full border border-gray-300 rounded-lg px-4 py-3 focus:outline-none focus:ring-2 focus:ring-blue-500">
                <option>Student</option>
                <option>Guide</option>
                <option>Admin</option>
              </select>
            </div>

            {/* Terms */}
            <div className="flex items-center gap-2">
              <input type="checkbox" />
              <span className="text-sm text-gray-600">
                I agree to the Terms & Conditions
              </span>
            </div>

            {/* Button */}
            <button
              type="submit"
              className="w-full bg-linear-to-r from-blue-500 to-blue-900 text-white py-3 rounded-lg font-semibold hover:scale-105 hover:shadow-lg duration-300"
            >
              Create Account
            </button>

            {/* Login Link */}
            <p className="text-center text-gray-600">
              Already have an account?{" "}
              <Link to={'/Login'} className="text-blue-600 font-semibold hover:underline">
                Login
              </Link>
            </p>

          </form>

        </div>
      </div>
    </div>
  );
}

export default Register;