
const dns = require("dns");

dns.setServers(["8.8.8.8", "8.8.4.4"]);

const dotenv = require("dotenv");
const path = require("path");

dotenv.config({
    path: path.join(__dirname, "../.env")
});

const mongoose = require("mongoose");
const Train = require("../models/trainmodel.js");
const trains = require("../train.js");

const seedDB = async () => {
    try {
        if (!process.env.MONGO_URI) {
            throw new Error("MONGO_URI is missing from .env");
        }

        await mongoose.connect(process.env.MONGO_URI, {
            serverSelectionTimeoutMS: 15000
        });

        console.log("MongoDB connected successfully!");

        await Train.deleteMany({});
        console.log("Total trains in train.js:", trains.length);

        const result = await Train.insertMany(trains, { ordered: false });

        console.log("Successfully inserted:", result.length);

        const totalInDB = await Train.countDocuments();
        console.log("Total trains in database:", totalInDB);

    } catch (error) {
        console.error("Seeding failed:", error.message);

    } finally {
        await mongoose.disconnect();
    }
};

seedDB();
