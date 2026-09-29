import Blog from "../models/blogModel.js";
import User from "../models/userModel.js";

// 1️⃣ Add Blog
const addBlog = async (req, res) => {
  try {
    const { title, content, authorId } = req.body;

    if (!title || !content || !authorId) {
      return res.status(400).json({ message: "All fields are required" });
    }

    const newBlog = await Blog.create({ title, content, authorId });

    res.status(201).json({
      success: true,
      message: "Blog added successfully",
      blog: newBlog,
    });
  } catch (error) {
    console.error("Add Blog Error:", error);
    res.status(500).json({ message: "Server error", error: error.message });
  }
};

// 2️⃣ Edit Blog
const editBlog = async (req, res) => {
  try {
    const { blogId } = req.params;
    const { title, content } = req.body;

    const blog = await Blog.findOne({ blogId: Number(blogId) });
    if (!blog) {
      return res.status(404).json({ message: "Blog not found" });
    }

    if (title) blog.title = title;
    if (content) blog.content = content;

    await blog.save();

    res.status(200).json({ success: true, message: "Blog updated", blog });
  } catch (error) {
    console.error("Edit Blog Error:", error);
    res.status(500).json({ message: "Server error", error: error.message });
  }
};

// 3️⃣ Delete Blog
const deleteBlog = async (req, res) => {
  try {
    const { blogId } = req.params;

    const blog = await Blog.findOneAndDelete({ blogId: Number(blogId) });
    if (!blog) {
      return res.status(404).json({ message: "Blog not found" });
    }

    res.status(200).json({ success: true, message: "Blog deleted" });
  } catch (error) {
    console.error("Delete Blog Error:", error);
    res.status(500).json({ message: "Server error", error: error.message });
  }
};

// 4️⃣ List All Blogs
const listBlogs = async (req, res) => {
  try {
    const blogs = await Blog.find().sort({ createdAt: -1 });

    // Extract all author IDs
    const authorIds = blogs.map((b) => b.authorId);

    // Fetch users whose userId matches any authorId
    const users = await User.find({ userId: { $in: authorIds } });

    // Create a map for fast lookup
    const userMap = {};
    users.forEach((user) => {
      userMap[user.userId] = user.username;
    });

    // Attach author name to each blog
    const finalBlogs = blogs.map((blog) => ({
      ...blog._doc,
      authorName: userMap[blog.authorId] || "Unknown",
    }));

    res.status(200).json({ success: true, blogs: finalBlogs });
  } catch (error) {
    console.error("List Blogs Error:", error);
    res.status(500).json({ message: "Server error", error: error.message });
  }
};

// 5️⃣ Get Blogs by UserId
const getBlogsByUserId = async (req, res) => {
  try {
    const { authorId } = req.query;
    if (!authorId) {
      return res.status(400).json({ message: "authorId is required" });
    }

    const blogs = await Blog.find({ authorId: Number(authorId) }).sort({
      createdAt: -1,
    });

    res.status(200).json({ success: true, blogs });
  } catch (error) {
    console.error("Get Blogs by User Error:", error);
    res.status(500).json({ message: "Server error", error: error.message });
  }
};

const getBlogByID = async (req, res) => {
  try {
    const { blogId } = req.query;
    const blog = await Blog.find({ blogId });

    return res.status(200).json({
      success: true,
      message: "Blog fetched",
      blog,
    });
  } catch (error) {
    console.error("Error in getBlogByID :", error);
    res.status(500).json({ message: "Server error", error: error.message });
  }
};

export {
  addBlog,
  editBlog,
  deleteBlog,
  listBlogs,
  getBlogsByUserId,
  getBlogByID,
};
