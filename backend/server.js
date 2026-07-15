import express from "express";
import dotenv from "dotenv";
import cors from "cors";

import connectDB from "./config/db.js";

import authRoutes from "./routes/authRoutes.js";
import foodRoutes from "./routes/foodRoutes.js";
import csvRoutes from "./routes/csvRoutes.js";
import adminRoutes from "./routes/adminRoutes.js";
import notificationRoutes from "./routes/notificationRoutes.js";
import ngoProfileRoutes from "./routes/ngoProfileRoutes.js";
import productRoutes from "./routes/productRoutes.js";   // ✅ ADD THIS

dotenv.config();

connectDB();

const app = express();

app.use(cors());
app.use(express.json());

app.use("/api/notifications", notificationRoutes);
app.use("/api/auth", authRoutes);
app.use("/api/food", foodRoutes);
app.use("/api/csv", csvRoutes);
app.use("/api/admin", adminRoutes);
app.use("/api/ngo-profile", ngoProfileRoutes);
app.use("/api/products", productRoutes);   // ✅ ADD THIS

app.get("/", (req, res) => {
  res.send("Food Redistribution API Running...");
});

const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});