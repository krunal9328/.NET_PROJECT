import React from "react";
import Slidebar from "../Slidebar";
import Header from "../Header";
import { Link } from 'react-router-dom'

import {
  Users,
  GraduationCap,
  UserCheck,
  Link2,
  CalendarDays,
  Target,
} from "lucide-react";

import {
  ResponsiveContainer,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  CartesianGrid,
  PieChart,
  Pie,
  Cell,
  Legend,
} from "recharts";

const AdminDashboard = () => {
  const cards = [
    {
      title: "Total Users",
      value: 150,
      icon: <Users size={30} />,
      color: "bg-blue-100 text-blue-600",
    },
    {
      title: "Students",
      value: 120,
      icon: <GraduationCap size={30} />,
      color: "bg-green-100 text-green-600",
    },
    {
      title: "Mentors",
      value: 25,
      icon: <UserCheck size={30} />,
      color: "bg-orange-100 text-orange-600",
    },
    {
      title: "Active Couplings",
      value: 95,
      icon: <Link2 size={30} />,
      color: "bg-purple-100 text-purple-600",
    },
    {
      title: "Sessions",
      value: 210,
      icon: <CalendarDays size={30} />,
      color: "bg-cyan-100 text-cyan-600",
    },
    {
      title: "Pending Goals",
      value: 34,
      icon: <Target size={30} />,
      color: "bg-red-100 text-red-600",
    },
  ];

  const monthlyData = [
    { month: "Jan", students: 20 },
    { month: "Feb", students: 35 },
    { month: "Mar", students: 50 },
    { month: "Apr", students: 45 },
    { month: "May", students: 70 },
    { month: "Jun", students: 90 },
  ];

  const roleData = [
    { name: "Students", value: 120 },
    { name: "Mentors", value: 25 },
    { name: "Admins", value: 5 },
  ];

  const COLORS = ["#2563EB", "#16A34A", "#F97316"];

  return (
    <div className="min-h-screen bg-slate-100">
      {/* Header */}
      <Header />

      <div className="flex">
        {/* Sidebar */}
        <Slidebar />

        {/* Main Content */}
        <main className="flex-1 p-8 overflow-y-auto">
          <h2 className="text-3xl font-bold mb-6">
      <Link to="/AdminDashboard" className="block hover:text-blue-600">AdminDashboard</Link>
          </h2>

          {/* Dashboard Cards */}
          <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
            {cards.map((card) => (
              <div
                key={card.title}
                className="bg-white rounded-xl shadow-lg p-6 flex justify-between items-center hover:shadow-xl transition"
              >
                <div>
                  <p className="text-gray-500">
                    {card.title}
                  </p>

                  <h3 className="text-3xl font-bold mt-2">
                    {card.value}
                  </h3>
                </div>

                <div
                  className={`${card.color} p-4 rounded-full`}
                >
                  {card.icon}
                </div>
              </div>
            ))}
          </div>

          {/* Charts */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mt-8">
            {/* Bar Chart */}
            <div className="bg-white rounded-xl shadow-lg p-6">
              <h3 className="text-xl font-semibold mb-4">
                Student Growth
              </h3>

              <ResponsiveContainer width="100%" height={320}>
                <BarChart data={monthlyData}>
                  <CartesianGrid strokeDasharray="3 3" />
                  <XAxis dataKey="month" />
                  <YAxis />
                  <Tooltip />
                  <Bar
                    dataKey="students"
                    fill="#2563EB"
                    radius={[8, 8, 0, 0]}
                  />
                </BarChart>
              </ResponsiveContainer>
            </div>

            {/* Pie Chart */}
            <div className="bg-white rounded-xl shadow-lg p-6">
              <h3 className="text-xl font-semibold mb-4">
                User Distribution
              </h3>

              <ResponsiveContainer width="100%" height={320}>
                <PieChart>
                  <Pie
                    data={roleData}
                    dataKey="value"
                    cx="50%"
                    cy="50%"
                    outerRadius={100}
                    label
                  >
                    {roleData.map((entry, index) => (
                      <Cell
                        key={index}
                        fill={COLORS[index % COLORS.length]}
                      />
                    ))}
                  </Pie>

                  <Tooltip />
                  <Legend />
                </PieChart>
              </ResponsiveContainer>
            </div>
          </div>

          {/* Recent Activities */}
          <div className="bg-white rounded-xl shadow-lg mt-8 p-6">
            <h3 className="text-xl font-semibold mb-4">
              Recent Activities
            </h3>

            <table className="w-full">
              <thead>
                <tr className="border-b text-left">
                  <th className="py-3">User</th>
                  <th>Status</th>
                  <th>Date</th>
                </tr>
              </thead>

              <tbody>
                <tr className="border-b">
                  <td className="py-3">Rahul Sharma</td>
                  <td className="text-green-600">
                    Session Completed
                  </td>
                  <td>05 Jul 2026</td>
                </tr>

                <tr className="border-b">
                  <td className="py-3">Priya Patel</td>
                  <td className="text-blue-600">
                    New Registration
                  </td>
                  <td>04 Jul 2026</td>
                </tr>

                <tr className="border-b">
                  <td className="py-3">Amit Kumar</td>
                  <td className="text-orange-600">
                    Goal Updated
                  </td>
                  <td>04 Jul 2026</td>
                </tr>

                <tr>
                  <td className="py-3">Neha Shah</td>
                  <td className="text-red-600">
                    Session Pending
                  </td>
                  <td>03 Jul 2026</td>
                </tr>
              </tbody>
            </table>
          </div>
        </main>
      </div>
    </div>
  );
};

export default AdminDashboard;