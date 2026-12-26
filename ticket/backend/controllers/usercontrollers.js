const userModel = require("../models/usermodel")
const admin=require("../models/admin.model")
const jwt = require("jsonwebtoken");
const bcrypt = require("bcrypt");
const createuser = async (req, res) => {
    try {
        const { name, email, password, phone, address, age, gender } = req.body;
        if (!name || !email || !password) {
            return res.status(400).json({ message: "Name, email and password are required" });
        }
        const existingUser = await userModel.findOne({ email });
        if (existingUser) {
            return res.status(409).json({ message: "User already exists with this email" });
        }
        const hashedPassword = await bcrypt.hash(password, 10);
        const user = await userModel.create({
            name,
            email,
            password: hashedPassword,
            phone,
            address,
            age,
            gender
        });
        return res.status(201).json({
            message: "User created",
            data: user
        });
    } catch (error) {
        console.log(error.message)
        return res.status(500).json({ message: error.message });
        
    }
    
}


const login = async (req, res) => {
    try {
        const { email, password } = req.body;
        if (!email || !password) {
            return res.status(400).json({
                message: "Email and password are required"
            });
        }
        const adminn = await admin.findOne({ email });

        if (adminn) {
            const isMatch = await bcrypt.compare(password, adminn.password);

            if (!isMatch) {
                return res.status(401).json({
                    message: "Invalid email or password"
                });
            }
            const token = jwt.sign(
                {
                    email: admin.email,
                    role: "admin"
                },
                process.env.JWT_ADMIN_SECRET,
                { expiresIn: "1d" }
            );

            return res.status(200).json({
                message: "Admin login successful",
                token,
                role: "admin"
            });
        }

        const user = await userModel.findOne({ email });

        if (!user) {
            return res.status(401).json({
                message: "Invalid email or password"
            });
        }

        const isMatch = await bcrypt.compare(password, user.password);

        if (!isMatch) {
            return res.status(401).json({
                message: "Invalid email or password"
            });
        }

        const token = jwt.sign(
            {
                email: user.email,
                role: "user"
            },
            process.env.JWT_SECRET,
            { expiresIn: "1d" }
        );

        return res.status(200).json({
            message: "Login successful",
            token,
            role: "user"
        });

    } catch (error) {
        console.error("Login error:", error);

        return res.status(500).json({
            message: "Internal server error"
        });
    }
}
const getUserProfile = async (req, res) => {
    const { email } = req.user

    try {
        const data = await userModel.findOne({
            email: email
        }).select("-password")
        if (!data) {
            return res.status(404).json("no user found")
        }
        res.status(200).json({
            data: data
        })
    } catch (error) {
        return res.status(500).json("internal server error")
    }
}
module.exports = { createuser, login, getUserProfile }


