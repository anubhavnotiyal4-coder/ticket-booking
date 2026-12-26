const express = require("express");
const Razorpay = require("razorpay");
const cors = require("cors");

require("dotenv").config();

const app = express();
const instance = new Razorpay({
    key_id: process.env.RAZORPAY_KEY_ID,
    key_secret: process.env.RAZORPAY_API_SECRET,
});

const {
    setRazorpayInstance
} = require("./controllers/paymentcontroller");

setRazorpayInstance(instance);

const db = require("./routes/db");
const user = require("./routes/userroute");
const admin = require("./routes/adminroute");
const trains = require("./routes/trainroutes");
const payment = require("./routes/paymentroute");

app.use(cors());
app.use(express.json());

app.use("/user", user);
app.use("/train", trains);
app.use("/admin", admin);
app.use("/payment", payment);

async function startApp() {
    try {
        await db();

        console.log("MongoDB connected successfully");

        const PORT = process.env.PORT || 3000;

        app.listen(PORT, () => {
            console.log(`Server running on port ${PORT}`);
        });

    } catch (error) {
        console.log("MongoDB connection failed:", error.message);
        console.error("LOGIN ERROR:", error);
    }
}

startApp();
app.listen(3000, () => {
    console.log("Server is running on port 3000");
});