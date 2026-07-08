import express from "express";
import {
  addFood,
  getFoods,
  acceptFood,
} from "../controllers/foodController.js";

const router = express.Router();

router.post("/add", addFood);

router.get("/", getFoods);

router.put("/accept/:id", acceptFood);

export default router;