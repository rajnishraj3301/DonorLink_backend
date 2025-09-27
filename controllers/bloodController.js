const mockData = [
    { hospital: "IGIMS, Patna", bloodGroup: "A+", units: 12 },
    { hospital: "S.S Hospital, Patna", bloodGroup: "B+", units: 6 },
    { hospital: "PARAS HRMI HOSPITAL, Patna", bloodGroup: "O-", units: 4 },
    { hospital: "CNS Hospital, Patna", bloodGroup: "A+", units: 8 },
    { hospital: "S.S Hospital, Patna", bloodGroup: "B-", units: 23 },
    { hospital: "Shrinivas Hospital, Patna", bloodGroup: "O+", units: 12 },
];

export const checkAvailability = async (req, res) => {
    try {
        const { bloodGroup } = req.body;
        const filtered = mockData.filter(
            (item) => item.bloodGroup.toUpperCase() === bloodGroup.toUpperCase()
        );
        res.json(filtered.length ? filtered : { msg: "No results found" });
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
};
