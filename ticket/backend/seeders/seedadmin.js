const dns = require("dns");
dns.setServers(["8.8.8.8", "8.8.4.4"]);
require("dotenv").config()
const mongoose = require("mongoose");
const bcrypt = require("bcrypt");
const Admin = require("../models/admin.model.js")
const seedAdmin = async () => {
    try {
        await mongoose.connect(process.env.MONGO_URI);
        console.log("Database connected")
        const email = process.env.SEED_ADMIN_EMAIL;
        const password = process.env.SEED_ADMIN_PASSWORD;

        if (!email || !password) {
            console.log("Set SEED_ADMIN_EMAIL and SEED_ADMIN_PASSWORD in .env");
            return;
        }

        const existing = await Admin.findOne({ email });
        if (existing) {
            console.log("Admin already exists");
            return;
        }

        const hashedPassword = await bcrypt.hash(password, 10);

        await Admin.create({
            name: "Super Admin",
            email,
            password: hashedPassword,
            role: "admin"
        });

        console.log("Admin created successfully");
    } catch (error) {
        console.log("Error:", error.message);
    } finally {
        await mongoose.disconnect();
        process.exit(0);
    }
};

seedAdmin();