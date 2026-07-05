import React, { useState } from "react";
import { Pencil, Trash2, Search } from "lucide-react";
import Slidebar from "../components/Slidebar";
import Header from "../components/Header";
// import Header from "../components/Header"; // Your navbar component

const ManageRoles = () => {
  const [roles, setRoles] = useState([
    {
      id: 1,
      role: "Admin",
      description: "Full access to all modules and settings.",
    },
    {
      id: 2,
      role: "Student",
      description: "Can view and manage own projects and tasks.",
    },
    {
      id: 3,
      role: "Faculty",
      description: "Can supervise students and manage project assignments.",
    },
  ]);

  const [search, setSearch] = useState("");
  const [roleName, setRoleName] = useState("");
  const [description, setDescription] = useState("");
  const [editId, setEditId] = useState(null);

  const filteredRoles = roles.filter((item) =>
    item.role.toLowerCase().includes(search.toLowerCase())
  );

  const handleSubmit = () => {
    if (!roleName || !description) return;

    if (editId) {
      setRoles(
        roles.map((r) =>
          r.id === editId
            ? { ...r, role: roleName, description }
            : r
        )
      );
      setEditId(null);
    } else {
      setRoles([
        ...roles,
        {
          id: Date.now(),
          role: roleName,
          description,
        },
      ]);
    }

    setRoleName("");
    setDescription("");
  };

  const handleEdit = (role) => {
    setRoleName(role.role);
    setDescription(role.description);
    setEditId(role.id);
  };

  const handleDelete = (id) => {
    setRoles(roles.filter((r) => r.id !== id));
  };

  return (
    <div className="min-h-screen bg-slate-100">

      {/* Header */}
      <Header />

      <div className="flex">

        {/* Sidebar */}
        <Slidebar />

        {/* Main Content */}
        <main className="flex-1 p-8">

          <div className="flex justify-between items-center mb-6">
            <div>
              <h2 className="text-3xl font-bold">Manage Roles</h2>
              <p className="text-gray-500">Home / Roles</p>
            </div>
          </div>

          <div className="bg-white rounded-lg shadow p-6">

            {/* Form */}
            <div className="grid md:grid-cols-2 gap-4 mb-5">

              <input
                type="text"
                placeholder="Role Name"
                value={roleName}
                onChange={(e) => setRoleName(e.target.value)}
                className="border rounded-md p-3"
              />

              <input
                type="text"
                placeholder="Description"
                value={description}
                onChange={(e) => setDescription(e.target.value)}
                className="border rounded-md p-3"
              />

            </div>

            <button
              onClick={handleSubmit}
              className={`px-5 py-2 rounded text-white mb-6 ${
                editId
                  ? "bg-green-600"
                  : "bg-blue-600"
              }`}
            >
              {editId ? "Update Role" : "Add Role"}
            </button>

            {/* Search */}
            <div className="relative w-80 mb-5">
              <Search
                size={18}
                className="absolute left-3 top-3 text-gray-400"
              />

              <input
                type="text"
                placeholder="Search Role..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                className="w-full border rounded-md py-2 pl-10"
              />
            </div>

            {/* Table */}
            <table className="w-full border rounded-lg overflow-hidden">

              <thead className="bg-gray-100">
                <tr>
                  <th className="p-3">ID</th>
                  <th className="p-3">Role</th>
                  <th className="p-3">Description</th>
                  <th className="p-3">Action</th>
                </tr>
              </thead>

              <tbody>
                {filteredRoles.map((role) => (
                  <tr key={role.id} className="border-t text-center">

                    <td className="p-3">{role.id}</td>

                    <td className="p-3">{role.role}</td>

                    <td className="p-3">{role.description}</td>

                    <td className="p-3">

                      <button
                        onClick={() => handleEdit(role)}
                        className="mr-3 text-blue-600"
                      >
                        <Pencil size={18} />
                      </button>

                      <button
                        onClick={() => handleDelete(role.id)}
                        className="text-red-600"
                      >
                        <Trash2 size={18} />
                      </button>

                    </td>

                  </tr>
                ))}
              </tbody>

            </table>

          </div>

        </main>

      </div>

    </div>
  );
};

export default ManageRoles;