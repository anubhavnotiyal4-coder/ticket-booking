const mongoose = require("mongoose");

const trainSchema = new mongoose.Schema({
    trainNumber: { type: String, required: true, unique: true, trim: true },
    trainName: { type: String, required: true, trim: true },
    from: { type: String, required: true, trim: true },
    to: { type: String, required: true, trim: true },
    departure: { type: String, required: true },
    arrival: { type: String, required: true },
    duration: { type: String, required: true },
    classes: { type: [String], required: true },
    fare: { type: Object, required: true },
    totalSeats: { type: Object, required: true },
    runsOn: { type: [String], required: true }
}, { timestamps: true });

module.exports = mongoose.model("Train", trainSchema);