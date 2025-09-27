import express from "express";
import { registerDonation, listDonations } from "../controllers/donationController.js";

const router = express.Router();

// Create a new donation registration
router.post("/register", registerDonation);

// List all donation registrations (most recent first)
router.get("/all", listDonations);

export default router;
