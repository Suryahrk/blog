// src/pages/AdminUsers.jsx
import { useEffect, useState } from "react";
import API from "../api/api";
import Navbar from "../components/Navbar";
import { useNavigate } from "react-router-dom";

const AdminUsers = () => {
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();

  useEffect(() => {
    const fetch = async () => {
      try {
        const res = await API.get("/user/list");
        setUsers(res.data.users || []);
      } catch (err) {
        console.error(err);
      } finally {
        setLoading(false);
      }
    };
    fetch();
  }, []);

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-950 via-black to-gray-900 text-white">
      <Navbar />
      <div className="container mx-auto p-8">
        <h1 className="text-4xl font-bold text-center text-white mb-8 tracking-wide">
          Admin — Manage Users
        </h1>
        <div className="mb-6 flex justify-center">
          <button
            className="bg-gradient-to-r from-blue-600 to-indigo-700 hover:from-indigo-700 hover:to-blue-800 text-white px-5 py-2 rounded-lg font-semibold shadow-md transition transform hover:scale-105"
            onClick={() => navigate("/admin")}
          >
            Back to Panel
          </button>
        </div>

        {loading ? (
          <p className="text-center text-blue-400 animate-pulse">Loading...</p>
        ) : (
          <div className="overflow-x-auto bg-gray-800 rounded-xl shadow-lg">
            <table className="min-w-full table-auto text-left">
              <thead className="bg-gray-700">
                <tr>
                  <th className="px-4 py-3 text-gray-200">ID</th>
                  <th className="px-4 py-3 text-gray-200">Username</th>
                  <th className="px-4 py-3 text-gray-200">Email</th>
                  <th className="px-4 py-3 text-gray-200">Number</th>
                  <th className="px-4 py-3 text-gray-200">Joined</th>
                </tr>
              </thead>
              <tbody>
                {users.map((u) => (
                  <tr
                    key={u.userId}
                    className="border-t border-gray-700 hover:bg-gray-700/50 transition"
                  >
                    <td className="px-4 py-3">{u.userId}</td>
                    <td className="px-4 py-3">{u.username}</td>
                    <td className="px-4 py-3">{u.email}</td>
                    <td className="px-4 py-3">{u.number}</td>
                    <td className="px-4 py-3">
                      {new Date(u.createdAt).toLocaleString()}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
};

export default AdminUsers;