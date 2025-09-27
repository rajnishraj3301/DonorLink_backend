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

// Allow local development and production origins
const allowedOrigins = [
    'http://localhost:5173',
    'http://localhost:5174',
    'http://localhost:3000',
    'https://donor-link-frontend-35e1.vercel.app'
    // Add your frontend domain when you deploy it
    // 'https://your-frontend-domain.netlify.app'
];

app.use(cors({
    origin: function (origin, callback) {
        // Allow requests with no origin (like mobile apps, curl, Postman)
        if (!origin) return callback(null, true);
        
        // In production, be more permissive for testing
        if (process.env.NODE_ENV !== 'production') {
            return callback(null, true);
        }
        
        if (allowedOrigins.indexOf(origin) !== -1) {
            return callback(null, true);
        } else {
            console.log('CORS blocked origin:', origin);
            return callback(new Error('CORS policy: This origin is not allowed'));
        }
    },
    credentials: true
}));
app.use(express.json());

// Health check routes
app.get('/', (req, res) => {
    res.json({ 
        message: 'Blood Donation Backend is running!',
        timestamp: new Date().toISOString(),
        env: process.env.NODE_ENV || 'development'
    });
});

app.get('/api', (req, res) => {
    res.json({ 
        message: 'Blood Donation API is active',
        version: '1.0.0',
        endpoints: [
            '/api/auth/login',
            '/api/auth/register', 
            '/api/auth/user',
            '/api/healthcare/register',
            '/api/donation/register',
            '/api/blood/availability'
        ]
    });
});

// Routes
app.use("/api/auth", authRoutes);
app.use("/api/healthcare", healthcareRoutes);
app.use("/api/donation", donationRoutes);
app.use("/api/blood", bloodRoutes);

const PORT = process.env.PORT || 5002;
app.listen(PORT, () => console.log(`Server running on port ${PORT}`));