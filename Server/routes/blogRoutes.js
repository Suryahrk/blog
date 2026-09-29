// routes/blogRoutes.js
import express from "express";
import {
  addBlog,
  editBlog,
  deleteBlog,
  listBlogs,
  getBlogsByUserId,
  getBlogByID
} from "../controller/blogController.js";

const router = express.Router();

router.post("/add", addBlog);
router.put("/edit/:blogId", editBlog);
router.delete("/delete/:blogId", deleteBlog);
router.get("/list", listBlogs);
router.get("/getBlogByID", getBlogByID)
router.get("/user", getBlogsByUserId); // /api/blog/user?authorId=1

export default router;
