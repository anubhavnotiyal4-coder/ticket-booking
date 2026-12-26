const mongoose = require("mongoose");

const passengerSchema = new mongoose.Schema({
    name: { type: String, required: true, trim: true },
    age: { type: Number, required: true, min: 1, max: 120 },
    gender: {
        type: String, required: true,
        enum: ["male", "female", "other"]
    }
}, { _id: false });

const bookingSchema = new mongoose.Schema({
    pnr: { type: String, required: true, unique: true },
    user: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "User",
        required: true
    },
    trainNumber: { type: String, required: true },
    trainName: { type: String, required: true },
    from: { type: String, required: true },
    to: { type: String, required: true },
    departure: { type: String, required: true },
    arrival: { type: String, required: true },
    journeyDate: { type: String, required: true },
    travelClass: { type: String, required: true },
    passengers: { type: [passengerSchema], required: true },
    contact: {
        phone: { type: String, required: true },
        email: { type: String, required: true }
    },
    totalFare: { type: Number, required: true },

    paymentStatus: {
        type: String,
        enum: ["PENDING", "PAID", "FAILED"],
        default: "PENDING"
    },
    razorpayOrderId: { type: String, default: null },
    razorpayPaymentId: { type: String, default: null },

    status: { type: String, enum: ["CONFIRMED", "CANCELLED"], default: "CONFIRMED" }

}, { timestamps: true });

module.exports = mongoose.model("Booking", bookingSchema);