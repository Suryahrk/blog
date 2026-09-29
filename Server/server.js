// server.js
import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import connectDB from "./startup/db.js";

import appRoutes from "./startup/mainRoutes.js";

dotenv.config();

const app = express();

// Middlewares
app.use(cors());
app.use(express.json());

// DB
connectDB();

// Register All Routes Here
appRoutes(app);   // <--- THIS is what you wanted

app.get("/", (req, res) => res.send("API is running..."));

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`Server running on port ${PORT}`));
