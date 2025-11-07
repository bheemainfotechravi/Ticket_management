import express from "express";
import { getSettings, updateSettings } from "../controllers/settingsController.js";

const router = express.Router();

// GET current settings
router.get("/rate", getSettings);

// UPDATE settings
router.put("/rate", updateSettings);

export default router;
