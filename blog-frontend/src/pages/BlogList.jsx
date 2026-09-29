// src/pages/BlogList.jsx
import { useEffect, useState } from "react";
import API from "../api/api";
import Navbar from "../components/Navbar";

const BlogList = () => {
  const [blogs, setBlogs] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchBlogs = async () => {
      try {
        const res = await API.get("/blog/list");
        setBlogs(res.data.blogs);
        setLoading(false);
      } catch (err) {
        setError(err.response?.data?.message || "Failed to fetch blogs");
        setLoading(false);
      }
    };
    fetchBlogs();
  }, []);

  if (loading)
    return (
      <p className="text-center mt-10 text-lg text-blue-400 animate-pulse">
        Loading blogs...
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
        <h1 className="text-4xl font-bold text-center text-white mb-12 tracking-wide">
          All Blogs
        </h1>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {blogs.map((blog) => (
            <div
              key={blog.blogId}
              className="bg-gray-800 rounded-xl shadow-lg p-6 transition transform hover:scale-105 hover:shadow-xl"
            >
              <h2 className="text-xl font-semibold mb-3 text-amber-400">
                {blog.title}
              </h2>
              <p className="text-gray-300 mb-4 leading-relaxed line-clamp-3">
                {blog.content}
              </p>
              <div className="flex justify-between text-sm text-gray-400 mt-auto">
                <span>{blog.authorName}</span>
                <span>{new Date(blog.createdAt).toLocaleDateString()}</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default BlogList;