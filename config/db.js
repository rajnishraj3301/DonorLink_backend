import mongoose from "mongoose";

const connectDB = async () => {
    try {
        // Support both MONGO_URL (used in .env) and MONGO_URI; fall back to local MongoDB
        const mongoURI = process.env.MONGO_URL || process.env.MONGO_URI || "mongodb://127.0.0.1:27017/blood-donation-app";
        const conn = await mongoose.connect(mongoURI, { useNewUrlParser: true, useUnifiedTopology: true });
        console.log(`MongoDB Connected: ${conn.connection.host}`);
    } catch (err) {
        console.error(`Error: ${err.message}`);
        process.exit(1);
    }
};

export default connectDB;
