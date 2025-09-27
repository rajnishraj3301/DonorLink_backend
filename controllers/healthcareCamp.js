import Healthcare from "../models/Healthcare.js";

export const registerHealthcare = async (req, res) => {
    try {
        const data = await Healthcare.create(req.body);
        res.status(201).json({ msg: "Registered successfully", data });
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
};
