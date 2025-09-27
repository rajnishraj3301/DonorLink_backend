import Donation from "../models/Donation.js";

export const registerDonation = async (req, res) => {
  try {
    const data = await Donation.create(req.body);
    // Keep existing shape for compatibility with current frontend
    return res.status(201).json({ msg: "Donation registered", data });
  } catch (err) {
    return res.status(500).json({ error: err.message });
  }
};

export const listDonations = async (req, res) => {
  try {
    // Sort by _id desc to approximate creation time without timestamps
    const docs = await Donation.find({}).sort({ _id: -1 });
    return res.status(200).json(docs);
  } catch (err) {
    return res.status(500).json({ error: err.message });
  }
};
