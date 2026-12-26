const mongoose = require("mongoose");

const userSchema = new mongoose.Schema({

    name: {
        type: String,
        required: true,
        trim: true,
        maxlength: 50
    },

    email: {
        type: String,
        required: true,
        unique: true,
        lowercase: true,
        trim: true,
        match: /^[^\s@]+@[^\s@]+\.[^\s@]+$/
    },

    password: {
        type: String,
        required: true,
        minlength: 6
    },

    phone: {
        type: String,
        required: true,
        unique: true,
        minlength: 10,
        maxlength: 15
    },

    address: {
        type: String,
        required: true,
        maxlength: 200
    },

    age: {
        type: Number,
        min: 18,
        max: 100
    },

    gender: {
        type: String,
        enum: ["male", "female", "other"]
    }

}, { timestamps: true });

const userModel = mongoose.model("User", userSchema);
module.exports = userModel;