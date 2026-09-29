import mongoose from "mongoose";
import AutoIncrementFactory from "mongoose-sequence";

const AutoIncrement = AutoIncrementFactory(mongoose);

const blogSchema = new mongoose.Schema(
  {
    blogId: {
      type: Number,
    },
    title: {
      type: String,
      required: true,
      trim: true,
    },
    content: {
      type: String,
      required: true,
    },
    authorId: {
      type: Number, // reference to userId
      required: true,
    },
  },
  { timestamps: true }
);

// Auto-increment blogId
blogSchema.plugin(AutoIncrement, { inc_field: "blogId", id: "blog_seq" });

const Blog = mongoose.model("Blog", blogSchema);
export default Blog;
