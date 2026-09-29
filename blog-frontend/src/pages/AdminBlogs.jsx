// src/pages/AdminBlogs.jsx
import { useEffect, useState } from "react";
import API from "../api/api";
import Navbar from "../components/Navbar";
import { useNavigate } from "react-router-dom";

const AdminBlogs = () => {
  const [blogs, setBlogs] = useState([]);
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();

  useEffect(() => {
    const fetch = async () => {
      try {
        const res = await API.get("/blog/list");
        setBlogs(res.data.blogs || []);
      } catch (err) {
        console.error(err);
      } finally {
        setLoading(false);
      }
    };
    fetch();
  }, []);

  const handleDelete = async (blogId) => {
    if (!window.confirm("Delete this blog?")) return;
    try {
      await API.delete(`/blog/delete/${blogId}`);
      setBlogs((b) => b.filter((x) => x.blogId !== blogId));
    } catch (err) {
      console.error(err);
      alert("Delete failed");
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-950 via-black to-gray-900 text-white">
      <Navbar />
      <div className="container mx-auto p-8">
        <h1 className="text-4xl font-bold text-center text-white mb-8 tracking-wide">
          Admin — Manage Blogs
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
                  <th className="px-4 py-3 text-gray-200">Title</th>
                  <th className="px-4 py-3 text-gray-200">Author</th>
                  <th className="px-4 py-3 text-gray-200">Created</th>
                  <th className="px-4 py-3 text-gray-200">Views</th>
                  <th className="px-4 py-3 text-gray-200">Actions</th>
                </tr>
              </thead>
              <tbody>
                {blogs.map((b) => (
                  <tr
                    key={b.blogId}
                    className="border-t border-gray-700 hover:bg-gray-700/50 transition"
                  >
                    <td className="px-4 py-3">{b.blogId}</td>
                    <td className="px-4 py-3">{b.title}</td>
                    <td className="px-4 py-3">{b.authorName || b.authorId}</td>
                    <td className="px-4 py-3">
                      {new Date(b.createdAt).toLocaleString()}
                    </td>
                    <td className="px-4 py-3">{b.views ?? 0}</td>
                    <td className="px-4 py-3 space-x-2">
                      <button
                        onClick={() =>
                          navigate(`/edit-blog?blogId=${b.blogId}`)
                        }
                        className="px-3 py-1 bg-gradient-to-r from-yellow-500 to-orange-600 hover:from-orange-600 hover:to-yellow-600 text-white rounded font-medium shadow-md transition duration-300"
                      >
                        Edit
                      </button>
                      <button
                        onClick={() => handleDelete(b.blogId)}
                        className="px-3 py-1 bg-gradient-to-r from-red-600 to-pink-700 hover:from-pink-700 hover:to-red-800 text-white rounded font-medium shadow-md transition duration-300"
                      >
                        Delete
                      </button>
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

export default AdminBlogs;