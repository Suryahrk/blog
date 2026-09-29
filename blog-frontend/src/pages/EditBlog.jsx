import { useState, useEffect } from "react";
import { useNavigate, useLocation } from "react-router-dom";
import API from "../api/api";
import Navbar from "../components/Navbar";

const EditBlog = () => {
    const navigate = useNavigate();
    const location = useLocation();
    const query = new URLSearchParams(location.search);
    const blogId = query.get("blogId");

    const [form, setForm] = useState({ title: "", content: "" });
    const [error, setError] = useState("");

    // Fetch blog details
    useEffect(() => {
        const fetchBlog = async () => {
            try {
                const res = await API.get(`/blog/getBlogByID?blogId=${blogId}`);
                if (res.data.blog && res.data.blog.length > 0) {
                    const blogData = res.data.blog[0]; // get first element
                    setForm({ title: blogData.title, content: blogData.content });
                } else {
                    setError("Blog not found");
                }
            } catch (err) {
                setError(err.response?.data?.message || "Failed to fetch blog");
            }
        };
        if (blogId) fetchBlog();
    }, [blogId]);


    const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

    const handleSubmit = async (e) => {
        e.preventDefault();
        if (!form.title || !form.content) {
            setError("All fields are required");
            return;
        }

        try {
            await API.put(`/blog/edit/${blogId}`, form);
            navigate("/my-blogs"); // redirect after update
        } catch (err) {
            setError(err.response?.data?.message || "Failed to update blog");
        }
    };

    return (
        <div className="min-h-screen bg-gray-100">
            <Navbar />

            <div className="flex justify-center items-start p-6">
                <div className="bg-white p-8 rounded-xl shadow-2xl w-full max-w-lg">
                    <h2 className="text-3xl font-bold mb-6 text-gray-800 text-center">Edit Blog</h2>
                    {error && <p className="text-red-500 text-center mb-4">{error}</p>}
                    <form className="space-y-4" onSubmit={handleSubmit}>
                        <input
                            type="text"
                            name="title"
                            placeholder="Blog Title"
                            value={form.title}
                            onChange={handleChange}
                            className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-400"
                        />
                        <textarea
                            name="content"
                            placeholder="Blog Content"
                            value={form.content}
                            onChange={handleChange}
                            rows="6"
                            className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-400"
                        ></textarea>
                        <button
                            type="submit"
                            className="w-full bg-yellow-400 hover:bg-yellow-500 text-white py-3 rounded-lg font-semibold transition duration-300"
                        >
                            Update Blog
                        </button>
                    </form>
                </div>
            </div>
        </div>
    );
};

export default EditBlog;
