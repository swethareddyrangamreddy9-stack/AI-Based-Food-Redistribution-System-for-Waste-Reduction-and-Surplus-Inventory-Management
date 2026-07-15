import express from "express";

import {
  addFood,
  getFoods,
  acceptFood,
  schedulePickup,
  getPickupSchedule,
  markPickedUp,
  getDonationHistory,
} from "../controllers/foodController.js";

const router = express.Router();

router.post("/add", addFood);

router.get("/", getFoods);

router.put("/accept/:id", acceptFood);

router.put("/schedule/:id", schedulePickup);

router.get("/pickups/:ngoId", getPickupSchedule);

router.put("/picked/:id", markPickedUp);

router.get("/history/:ngoId", getDonationHistory);

export default router;