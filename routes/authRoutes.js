import express from "express";
import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";
import User from "../models/User.js";

const router = express.Router();

// Middleware to verify JWT token
const verifyToken = async (req, res, next) => {
    try {
        const token = req.headers.authorization?.split(' ')[1];
        if (!token) {
            return res.status(401).json({ message: 'Access denied. No token provided.' });
        }

        const decoded = jwt.verify(token, process.env.JWT_SECRET);
        req.userId = decoded.id;
        next();
    } catch (error) {
        res.status(401).json({ message: 'Invalid token.' });
    }
};

// Get user data
router.get('/user', verifyToken, async (req, res) => {
    try {
        const user = await User.findById(req.userId).select('-password');
        if (!user) {
            return res.status(404).json({ message: 'User not found' });
        }
        res.json(user);
    } catch (error) {
        res.status(500).json({ message: 'Server error' });
    }
});

// 🔹 User Signup
router.post('/register', async (req, res) => {
    try {
        const { fullName, email, password } = req.body;

        // Check if user exists
        const userExists = await User.findOne({ email });
        if (userExists) {
            return res.status(400).json({ message: 'User already exists' });
        }

        // Hash password
        const hashedPassword = await bcrypt.hash(password, 10);

        // Create user
        const newUser = new User({ fullName, email, password: hashedPassword });
        await newUser.save();

        // Generate token
        const token = jwt.sign(
            { userId: newUser._id },
            process.env.JWT_SECRET,
            { expiresIn: "3h" }
        );

        res.status(201).json({
            message: "Signup successful",
            token
        });

    } catch (err) {
        res.status(500).json({ message: "Server error", error: err.message });
    }
});

// 🔹 User Login
router.post('/login', async (req, res) => {
    try {
        const { email, password } = req.body;
        console.log('👉 Login attempt:', { email, passwordLength: password?.length });

        if (!email || !password) {
            console.log('❌ Missing email or password');
            return res.status(400).json({ message: "Email and password are required" });
        }

        // Find user
        const user = await User.findOne({ email: email.toLowerCase().trim() });
        if (!user) {
            console.log('❌ User not found:', email);
            return res.status(401).json({ message: "Invalid credentials" });
        }

        // Debug log (temporary)
        console.log('📝 Debug:', {
            email,
            userFound: !!user,
            hasPassword: !!user.password,
            passwordLength: user.password?.length
        });

        // Compare passwords
        const match = await bcrypt.compare(password, user.password);
        console.log('🔐 Password check:', { email, match });

        if (!match) {
            console.log('❌ Password mismatch:', email);
            return res.status(401).json({ message: "Invalid credentials" });
        }

        // Verify JWT_SECRET exists
        if (!process.env.JWT_SECRET) {
            console.error('❌ JWT_SECRET not found in environment');
            return res.status(500).json({ message: "Server configuration error" });
        }

        // Create token with user info in payload
        const token = jwt.sign(
            { 
                id: user._id,
                email: user.email,
                fullName: user.fullName
            },
            process.env.JWT_SECRET,
            { expiresIn: "3h" }
        );

        // Send user data
        const userData = {
            _id: user._id,
            fullName: user.fullName,
            email: user.email
        };

        console.log('✅ Login successful:', { email, userId: user._id, fullName: user.fullName });
        
        res.json({
            message: "Login successful",
            token,
            user: userData
        });

    } catch (err) {
        console.error('🔥 Login error:', err);
        res.status(500).json({ message: "Server error", error: err.message });
    }
});

// 🔹 Forgot Password (simulated OTP)
router.post('/forgot-password', async (req, res) => {
    try {
        const { email } = req.body;

        const user = await User.findOne({ email });
        if (!user) {
            return res.status(404).json({ message: "Email not found" });
        }

        // Generate fake OTP (for testing)
        const otp = Math.floor(100000 + Math.random() * 900000);
        console.log(`OTP for ${email}: ${otp}`);

        res.json({
            message: "OTP sent (simulated)",
            otp
        });

    } catch (err) {
        res.status(500).json({ message: "Error", error: err.message });
    }
});

export default router;
