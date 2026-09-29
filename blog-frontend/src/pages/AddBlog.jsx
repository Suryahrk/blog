// src/pages/AddBlog.jsx
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import API from "../api/api";
import Navbar from "../components/Navbar";

const AddBlog = () => {
  const navigate = useNavigate();
  const [form, setForm] = useState({ title: "", content: "" });
  const [error, setError] = useState("");

  const user = JSON.parse(localStorage.getItem("user"));

  const handleChange = (e) =>
    setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!form.title || !form.content) {
      setError("All fields are required");
      return;
    }

    try {
      await API.post("/blog/add", {
        ...form,
        authorId: user.userId,
      });
      navigate("/my-blogs");
    } catch (err) {
      setError(err.response?.data?.message || "Failed to add blog");
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-950 via-black to-gray-900 text-white">
      <Navbar />

      <div className="flex justify-center items-start p-8">
        <div className="bg-gray-900/90 border border-gray-700 p-10 rounded-xl shadow-2xl w-full max-w-lg">
          <h2 className="text-3xl font-bold text-center text-white mb-6 tracking-wide">
            Add New Blog
          </h2>
          {error && <p className="text-red-400 text-center mb-4">{error}</p>}
          <form className="space-y-6" onSubmit={handleSubmit}>
            <div>
              <label className="block text-sm font-medium text-gray-300 mb-2">
                Blog Title
              </label>
              <input
                type="text"
                name="title"
                placeholder="Enter blog title"
                value={form.title}
                onChange={handleChange}
                className="w-full px-4 py-3 rounded-lg bg-gray-800 text-gray-100 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-500 border border-gray-700"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-300 mb-2">
                Blog Content
              </label>
              <textarea
                name="content"
                placeholder="Write your blog content..."
                value={form.content}
                onChange={handleChange}
                rows="6"
                className="w-full px-4 py-3 rounded-lg bg-gray-800 text-gray-100 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-500 border border-gray-700"
              ></textarea>
            </div>
            <button
              type="submit"
              className="w-full bg-gradient-to-r from-blue-600 via-indigo-600 to-purple-700 text-white py-3 rounded-lg font-semibold tracking-wide transition duration-300 shadow-lg hover:scale-105"
            >
              Add Blog
            </button>
          </form>
        </div>
      </div>
    </div>
  );
};

export default AddBlog;