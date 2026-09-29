import express from "express";
import userRoutes from "../routes/userRoutes.js";
import blogRoutes from "../routes/blogRoutes.js";

export default function routes(app) {
  app.use("/api/user", userRoutes);
  app.use("/api/blog", blogRoutes);
}
