import { Link ,useNavigate} from "react-router-dom";
import Register from "./Register";
import {useState} from 'react'


const Login = ({ handleLogin }) => {
   const navigate = useNavigate();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

 const submitHandler = (e) => {
  e.preventDefault();

  const role = handleLogin(email, password);

  if (role === "admin") {
    navigate("/adminDashboard");
  } else if (role === "student") {
    navigate("/studentDashboard");
  }
};

  return (
    <div className="min-h-screen bg-linear-to-br from-blue-500 via-indigo-500 to-purple-600 flex items-center justify-center px-4">
      <div className="w-full max-w-md bg-white rounded-2xl shadow-2xl overflow-hidden">

        {/* Header */}
        <div className="bg-linear-to-r from-blue-500 to-blue-900 text-white text-center py-10">

          <div className="w-20 h-20 mx-auto rounded-full bg-white/20 flex items-center justify-center mb-4">
            <svg
              xmlns="http://www.w3.org/2000/svg"
              className="w-10 h-10"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth="2"
                d="M12 14l9-5-9-5-9 5 9 5zm0 0v6m0-6l-6-3m6 3l6-3"
              />
            </svg>
          </div>

          <h1 className="text-3xl font-bold">SMS</h1>
          <p className="text-blue-100 mt-2">
            Student  Mentoring System
          </p>
        </div>

        {/* Form */}
        <div className="p-8">

          <h2 className="text-2xl font-bold text-center text-gray-800">
            Welcome Back
          </h2>

          <p className="text-center text-gray-500 mt-2 mb-8">
            Login to continue
          </p>

         <form
  className="space-y-5"
  onSubmit={(e) => {
    submitHandler(e);
  }}
>

            <div>
              <label className="block mb-2 text-sm font-medium text-gray-700">
                Email Address
              </label>

            <input
  type="email"
  placeholder="Enter your email"
  value={email}
  onChange={(e) => setEmail(e.target.value)}
  className="w-full border border-gray-300 rounded-lg px-4 py-3 focus:outline-none focus:ring-2 focus:ring-blue-500"
/>
            </div>

            <div>
              <label className="block mb-2 text-sm font-medium text-gray-700">
                Password
              </label>

           <input
  type="password"
  placeholder="Enter your password"
  value={password}
  onChange={(e) => setPassword(e.target.value)}
  className="w-full border border-gray-300 rounded-lg px-4 py-3 focus:outline-none focus:ring-2 focus:ring-blue-500"
/>
            </div>

            <div className="flex justify-between items-center">

              <label className="flex items-center space-x-2 text-sm">
                <input type="checkbox" />
                <span>Remember Me</span>
              </label>

              <a href="#" className="text-blue-600 hover:underline text-sm">
                Forgot Password?
              </a>

            </div>

            <button
              type="submit"
              className="w-full bg-linear-to-r from-blue-500 to-blue-900 text-white py-3 rounded-lg font-semibold hover:scale-105 duration-300 shadow-lg"
            >
              Sign In
            </button>
            <div>don't have a account ? <Link to={"/Register"}>Register Now</Link></div>
            

          </form>

          {/* Demo Credentials */}
          <div className="mt-8 border border-blue-100 bg-blue-50 rounded-xl p-4">

            <h3 className="font-semibold text-blue-700 mb-3">
              Demo Login
            </h3>

            <div className="flex justify-between text-sm">

              <span className="bg-red-500 text-white px-2 py-1 rounded">
                Admin
              </span>

              <span className="text-gray-600">
                admin@spms.com
              </span>

              <span className="text-gray-600">
                admin123
              </span>

            </div>

          </div>

        </div>
      </div>
    </div>
  );
};

export default Login;


    