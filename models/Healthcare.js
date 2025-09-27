import mongoose from "mongoose";

const healthcareSchema = new mongoose.Schema({
    name: String,
    age: Number,
    contact: String,
    location: String,
    symptoms: String,
    date: { type: Date, default: Date.now },
});

export default mongoose.model("Healthcare", healthcareSchema);
