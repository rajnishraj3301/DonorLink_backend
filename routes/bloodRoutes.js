import express from "express";
import { checkAvailability } from "../controllers/bloodController.js";

const router = express.Router();
router.post("/availability", checkAvailability);

export default router;
