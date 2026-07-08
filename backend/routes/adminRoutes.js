import express from "express";

import {
  getDashboardStats,
  getUsers,
  deleteUser,
  getFoods,
  deleteFood,
} from "../controllers/adminController.js";

const router = express.Router();

// Dashboard Statistics
router.get("/stats", getDashboardStats);

// Users
router.get("/users", getUsers);
router.delete("/users/:id", deleteUser);

// Food
router.get("/foods", getFoods);
router.delete("/foods/:id", deleteFood);

export default router;