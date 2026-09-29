// src/pages/AdminPanel.jsx
import { useEffect, useState } from "react";
import API from "../api/api";
import Navbar from "../components/Navbar";
import { useNavigate } from "react-router-dom";

const AdminPanel = () => {
  const navigate = useNavigate();
  const [stats, setStats] = useState({ blogs: 0, users: 0 });

  useEffect(() => {
    const fetchData = async () => {
      try {
        const blogsRes = await API.get("/blog/list");
        const usersRes = await API.get("/user/list");
        setStats({
          blogs: blogsRes.data.blogs.length,
          users: usersRes.data.users.length,
        });
      } catch (err) {
        console.error("Failed to load admin data", err);
      }
    };
    fetchData();
  }, []);

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-950 via-black to-gray-900 text-white">
      <Navbar />

      <div className="p-8">
        <h1 className="text-4xl font-bold text-center text-white mb-12 tracking-wide">
          Admin Panel
        </h1>

        {/* Stats Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-12">
          <StatCard title="Total Blogs" value={stats.blogs} accent="blue" />
          <StatCard title="Total Users" value={stats.users} accent="emerald" />
        </div>

        {/* Action Buttons */}
        <div className="flex justify-center space-x-6">
          <ActionButton
            label="Manage Blogs"
            gradient="from-blue-600 to-indigo-700 hover:from-indigo-700 hover:to-blue-800"
            onClick={() => navigate("/admin/blogs")}
          />
          <ActionButton
            label="Manage Users"
            gradient="from-emerald-500 to-teal-600 hover:from-teal-600 hover:to-emerald-700"
            onClick={() => navigate("/admin/users")}
          />
        </div>
      </div>
    </div>
  );
};

// Reusable components
const StatCard = ({ title, value, accent }) => (
  <div className="bg-gray-800 rounded-xl shadow-lg p-8 text-center transition transform hover:scale-105 hover:shadow-xl">
    <h2 className={`text-lg font-medium mb-2 text-${accent}-400`}>{title}</h2>
    <p className={`text-4xl font-bold text-${accent}-500`}>{value}</p>
  </div>
);

const ActionButton = ({ label, gradient, onClick }) => (
  <button
    className={`bg-gradient-to-r ${gradient} text-white py-3 px-6 rounded-lg font-semibold shadow-md transform hover:scale-110 transition duration-300`}
    onClick={onClick}
  >
    {label}
  </button>
);

export default AdminPanel;