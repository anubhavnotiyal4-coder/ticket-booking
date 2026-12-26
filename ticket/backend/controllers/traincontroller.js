const Train = require("../models/trainmodel")
const getTrains = async (req, res) => {
    try {
        const { from, to, date } = req.query;
        const filter = {};

        if (from) filter.from = new RegExp(`^${from}$`, "i");
        if (to) filter.to = new RegExp(`^${to}$`, "i");
        if (date) {
            const start = new Date(date);
            const end = new Date(date);
            end.setDate(end.getDate() + 1);
            filter.date = { $gte: start, $lt: end };
        }

        const trains = await Train.find(filter).sort({ date: 1 });
        res.json(trains);


    } catch (err) {
        res.status(500).json({ message: err.message });
    }
};

const getTrainById = async (req, res) => {
    try {
        const train = await Train.findById(req.params.id);
        if (!train) return res.status(404).json({ message: "Train not found" });
        res.json(train);
    } catch (err) {
        res.status(500).json({ message: err.message });
    }
};

const addTrain = async (req, res) => {
    try {
        const train = await Train.create(req.body);
        res.status(201).json(train);
    } catch (err) {
        res.status(400).json({ message: err.message });
    }
};
const updateTrain = async (req, res) => {
    try {
        const train = await Train.findByIdAndUpdate(req.params.id, req.body, {
            new: true,
            runValidators: true,
        });
        if (!train) return res.status(404).json({ message: "Train not found" });
        res.json(train);
    } catch (err) {
        res.status(400).json({ message: err.message });
    }
};

const deleteTrain = async (req, res) => {
    try {
        const train = await Train.findByIdAndDelete(req.params.id);
        if (!train) return res.status(404).json({ message: "Train not found" });
        res.json({ message: "Train deleted" });
    } catch (err) {
        res.status(500).json({ message: err.message });
    }
};


module.exports = { deleteTrain, updateTrain, addTrain, getTrains, getTrainById }