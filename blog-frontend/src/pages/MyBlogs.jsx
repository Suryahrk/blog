// src/pages/MyBlogs.jsx
import { useEffect, useState } from "react";
import API from "../api/api";
import Navbar from "../components/Navbar";
import { useNavigate } from "react-router-dom";

const MyBlogs = () => {
  const navigate = useNavigate();
  const [blogs, setBlogs] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const user = JSON.parse(localStorage.getItem("user"));

  const fetchMyBlogs = async () => {
    try {
      const res = await API.get(`/blog/user?authorId=${user.userId}`);
      setBlogs(res.data.blogs);
      setLoading(false);
    } catch (err) {
      setError(err.response?.data?.message || "Failed to fetch your blogs");
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchMyBlogs();
  }, []);

  const handleDelete = async (blogId) => {
    if (!window.confirm("Are you sure you want to delete this blog?")) return;
    try {
      await API.delete(`/blog/delete/${blogId}`);
      fetchMyBlogs();
    } catch (err) {
      alert(err.response?.data?.message || "Failed to delete blog");
    }
  };

  if (loading)
    return (
      <p className="text-center mt-10 text-lg text-blue-400 animate-pulse">
        Loading your blogs...
      </p>
    );
  if (error)
    return (
      <p className="text-center mt-10 text-red-500 font-semibold">{error}</p>
    );

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-950 via-black to-gray-900 text-white">
      <Navbar />

      <div className="p-8">
        <div className="flex justify-between items-center mb-8">
          <h1 className="text-4xl font-bold text-white tracking-wide">
            My Blogs
          </h1>
          <button
            className="bg-gradient-to-r from-blue-600 to-indigo-700 hover:from-indigo-700 hover:to-blue-800 text-white py-2 px-5 rounded-lg font-semibold shadow-md hover:scale-105 transition duration-300"
            onClick={() => navigate("/add-blog")}
          >
            Add Blog
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {blogs.map((blog) => (
            <div
              key={blog.blogId}
              className="bg-gray-800 rounded-xl shadow-lg p-6 flex flex-col justify-between transition transform hover:scale-105 hover:shadow-xl"
            >
              <h2 className="text-xl font-semibold mb-3 text-amber-400">
                {blog.title}
              </h2>
              <p className="text-gray-300 mb-4 leading-relaxed line-clamp-3">
                {blog.content}
              </p>
              <div className="flex justify-between items-center mt-auto">
                <span className="text-gray-400 text-sm">
                  {new Date(blog.createdAt).toLocaleDateString()}
                </span>
                <div className="space-x-2">
                  <button
                    className="bg-gradient-to-r from-yellow-500 to-orange-600 hover:from-orange-600 hover:to-yellow-600 text-white py-1 px-4 rounded font-medium shadow-md transition duration-300"
                    onClick={() =>
                      (window.location.href = `/edit-blog?blogId=${blog.blogId}`)
                    }
                  >
                    Edit
                  </button>
                  <button
                    className="bg-gradient-to-r from-red-600 to-pink-700 hover:from-pink-700 hover:to-red-800 text-white py-1 px-4 rounded font-medium shadow-md transition duration-300"
                    onClick={() => handleDelete(blog.blogId)}
                  >
                    Delete
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default MyBlogs;