import express from "express";
import dotenv from "dotenv";
import cors from "cors";
import connectDB from "./config/db.js";

import authRoutes from "./routes/authRoutes.js";
import healthcareRoutes from "./routes/healthcareRoutes.js";
import donationRoutes from "./routes/donationRoutes.js";
import bloodRoutes from "./routes/bloodRoutes.js";

dotenv.config();
connectDB();

const app = express();

// Allow multiple local frontend origins (5173 and 5174) and keep credentials enabled
const allowedOrigins = [
    'http://localhost:5173',
    'http://localhost:5174'
];

app.use(cors({
    origin: function (origin, callback) {
        // Allow requests with no origin like mobile apps or curl
        if (!origin) return callback(null, true);
        if (allowedOrigins.indexOf(origin) !== -1) {
            return callback(null, true);
        } else {
            return callback(new Error('CORS policy: This origin is not allowed'));
        }
    },
    credentials: true
}));
app.use(express.json());

// Simple test route
app.get('/', (req, res) => res.send('Backend is running'));

// Routes
app.use("/api/auth", authRoutes);
app.use("/api/healthcare", healthcareRoutes);
app.use("/api/donation", donationRoutes);
app.use("/api/blood", bloodRoutes);

const PORT = process.env.PORT || 5002;
app.listen(PORT, () => console.log(`Server running on port ${PORT}`));
