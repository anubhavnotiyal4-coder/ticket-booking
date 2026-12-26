const bookingModel=require("../models/bookingmodel")
const Train = require("../models/trainmodel")
const user = require("../models/usermodel")
const crypto = require("crypto");
const bookTicket = async (req, res) => {
    try {
        const email = req.user.email;
        const {
            trainId,
            from,
            to,
            journeyDate,
            travelClass,
            passengers,
            contact
        } = req.body;

        if (
            !trainId || !from || !to || !journeyDate ||
            !travelClass || !passengers || !contact
        ) {
            return res.status(400).json({
                message: "Please provide all required details"
            });
        }

        if (!Array.isArray(passengers) || passengers.length === 0) {
            return res.status(400).json({
                message: "At least one passenger is required"
            });
        }

        const userData = await user.findOne({ email }).select("-password");

        if (!userData) {
            return res.status(404).json({
                message: "User not found"
            });
        }

        const train = await Train.findById(trainId);

        if (!train) {
            return res.status(404).json({
                message: "Train not found"
            });
        }

        if (
            train.from.toLowerCase() !== from.toLowerCase() ||
            train.to.toLowerCase() !== to.toLowerCase()
        ) {
            return res.status(400).json({
                message: "Invalid train route"
            });
        }

        if (!train.classes.includes(travelClass)) {
            return res.status(400).json({
                message: "Invalid travel class"
            });
        }

        const fare = train.fare[travelClass];

        if (fare === undefined || fare === null) {
            return res.status(400).json({
                message: "Fare not available for this class"
            });
        }
        if (train.totalSeats[travelClass] < passengers.length) {
            return res.status(400).json({
                message: "Not enough seats available"
            });
        }
        train.totalSeats[travelClass] -= passengers.length;

        await train.save();

        const totalFare = fare * passengers.length;

        const pnr = crypto.randomInt(
            1000000000,
            10000000000
        ).toString();

        const booking = await bookingModel.create({
            pnr,
            user: userData._id,
            trainNumber: train.trainNumber,
            trainName: train.trainName,
            from,
            to,
            departure: train.departure,
            arrival: train.arrival,
            journeyDate,
            travelClass,
            passengers,
            contact,
            totalFare
        });

        return res.status(201).json({
            message: "Ticket booked successfully",
            booking
        });

    } catch (error) {
        console.log("Booking Error:", error);

        return res.status(500).json({
            message: "Internal server error"
        });
    }
};

const getMyBookings = async (req, res) => {
    try {
        const { email } = req.user
        const data = await user.findOne({ email })
        const bookings = await bookingModel.find({
            user: data._id
        }).sort({ createdAt: -1 });
        if (bookings.length === 0) {
            return res.status(404).json({
                message: "No bookings found"
            });
        }
        return res.status(200).json({
            message: "Bookings fetched successfully",
            totalBookings: bookings.length,
            bookings
        });

    } catch (error) {
        console.log(error);
        return res.status(500).json({
            message: "Internal server error"
        });
    }
};

const cancelBooking = async (req, res) => {
    try {
        const { email } = req.user;
        const { pnr } = req.params;

        const data = await user.findOne({ email });

        if (!data) {
            return res.status(404).json({
                message: "User not found"
            });
        }

        if (!pnr) {
            return res.status(400).json({
                message: "PNR is required"
            });
        }

        const book = await bookingModel.findOne({
            pnr,
            user: data._id
        });

        if (!book) {
            return res.status(404).json({
                message: "Booking not found"
            });
        }

        if (book.status === "CANCELLED") {
            return res.status(400).json({
                message: "Already cancelled"
            });
        }

        book.status = "CANCELLED";
        await book.save();

        return res.status(200).json({
            message: "Ticket cancelled successfully",
            booking: book
        });

    } catch (error) {
        console.log(error);

        return res.status(500).json({
            message: "Internal server error"
        });
    }
}

module.exports = { bookTicket, getMyBookings, cancelBooking };