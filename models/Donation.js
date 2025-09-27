import mongoose from "mongoose";

const donationSchema = new mongoose.Schema({
    name: String,
    bloodGroup: String,
    contact: String,
    donationDate: String,
});

export default mongoose.model("Donation", donationSchema);
