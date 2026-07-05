import React from 'react'
import { Link } from 'react-router-dom'

const Slidebar = () => {
  return (
    <>
     <aside className="w-64 bg-white shadow min-h-screen p-5">
          <ul className="space-y-4">
          <li><Link to="/AdminDashboard" className="block hover:text-blue-600">Dashboard</Link></li> 
            <li>Manage Users</li>
           <li>
  <Link to="/ManageRole" className="block hover:text-blue-600">Manage Roles</Link>
  </li>
            <li>Mentorship Couplings</li>
            <li>Mentoring Goals</li>
            <li>Mentoring Sessions</li>
            <li>Session Notes</li>
            <li>Status</li>
            <li>Reports</li>
          </ul>
        </aside>
    </>
  )
}

export default Slidebar