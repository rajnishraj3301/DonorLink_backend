import express from "express";
import { registerHealthcare } from "../controllers/healthcareCamp.js";

const router = express.Router();
router.post("/register", registerHealthcare);

export default router;
