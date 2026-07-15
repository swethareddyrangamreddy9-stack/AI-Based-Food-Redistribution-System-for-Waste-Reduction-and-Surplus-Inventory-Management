import express from "express";

import {
  saveProfile,
  getProfile,
} from "../controllers/ngoProfileController.js";

const router = express.Router();

router.post("/", saveProfile);

router.get("/:userId", getProfile);

export default router;
