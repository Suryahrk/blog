// src/pages/Dashboard.jsx
import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import API from "../api/api";
import Navbar from "../components/Navbar";

const Dashboard = () => {
  const navigate = useNavigate();
  const [stats, setStats] = useState({ total: 0, myBlogs: 0 });
  const [recentBlogs, setRecentBlogs] = useState([]);

  const user = JSON.parse(localStorage.getItem("user"));

  useEffect(() => {
    const fetchData = async () => {
      try {
        const [allRes, myRes] = await Promise.all([
          API.get("/blog/list"),
          API.get(`/blog/user?authorId=${user.userId}`),
        ]);

        const allBlogs = allRes.data.blogs || [];
        const myBlogs = myRes.data.blogs || [];

        setStats({
          total: allBlogs.length,
          myBlogs: myBlogs.length,
        });

        setRecentBlogs(allBlogs.slice(0, 3));
      } catch (err) {
        console.error("Failed to load dashboard data", err);
      }
    };

    if (user?.userId) {
      fetchData();
    }
  }, [user?.userId]);

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-950 via-black to-gray-900 text-white">
      <Navbar />

      <div className="p-8">
        {/* Heading */}
        <h1 className="text-4xl font-bold text-center text-white mb-12 tracking-wide">
          Dashboard
        </h1>

        {/* Stats Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-12">
          <StatCard title="Total Blogs" value={stats.total} accent="blue" />
          <StatCard title="My Blogs" value={stats.myBlogs} accent="emerald" />
        </div>

        {/* Quick Actions */}
        <div className="flex justify-center space-x-6 mb-12">
          <ActionButton
            label="Add Blog"
            gradient="from-emerald-500 to-teal-600 hover:from-teal-600 hover:to-emerald-700"
            onClick={() => navigate("/add-blog")}
          />
          <ActionButton
            label="View My Blogs"
            gradient="from-blue-600 to-indigo-700 hover:from-indigo-700 hover:to-blue-800"
            onClick={() => navigate("/my-blogs")}
          />
        </div>

        {/* Recent Blogs */}
        <h2 className="text-2xl font-semibold mb-8 text-white">
          Recent Blogs
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {recentBlogs.map((blog) => (
            <div
              key={blog.blogId}
              className="bg-gray-800 rounded-xl shadow-lg p-6 transition transform hover:scale-105 hover:shadow-xl"
            >
              <h3 className="text-lg font-semibold mb-3 text-amber-400">
                {blog.title}
              </h3>
              <p className="text-gray-300 line-clamp-3">{blog.content}</p>
              <span className="text-gray-500 text-sm block mt-3">
                {new Date(blog.createdAt).toLocaleDateString()}
              </span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

// Reusable components
const StatCard = ({ title, value, accent }) => (
  <div className="bg-gray-800 rounded-xl p-8 shadow-lg text-center transition transform hover:scale-105 hover:shadow-xl">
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

export default Dashboard;