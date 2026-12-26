const crypto = require("crypto");

const Booking = require("../models/bookingmodel");
const User = require("../models/usermodel");

let instance;

const setRazorpayInstance = (razorpayInstance) => {
    instance = razorpayInstance;
};

const createOrder = async (req, res) => {
    try {

        const { bookingId } = req.body;

        const user = await User.findOne({
            email: req.user.email
        });

        if (!user) {
            return res.status(404).json({
                message: "User not found"
            });
        }

        const booking = await Booking.findOne({
            _id: bookingId,
            user: user._id
        });

        if (!booking) {
            return res.status(404).json({
                message: "Booking not found"
            });
        }

        if (booking.paymentStatus === "PAID") {
            return res.status(400).json({
                message: "Booking already paid"
            });
        }

        const order = await instance.orders.create({
            amount: Math.round(booking.totalFare * 100),
            currency: "INR",
            receipt: booking.pnr
        });

        booking.razorpayOrderId = order.id;
        await booking.save();
        res.status(200).json({
            message: "Order created successfully",
            order
        });

    } catch (error) {

        console.log("CREATE ORDER ERROR:", error);

        res.status(500).json({
            message: error.message
        });

    }
};
const verifyPayment = async (req, res) => {
    try {

        const {
            bookingId,
            razorpay_order_id,
            razorpay_payment_id,
            razorpay_signature
        } = req.body;

        const user = await User.findOne({
            email: req.user.email
        });

        if (!user) {
            return res.status(404).json({
                message: "User not found"
            });
        }

        const booking = await Booking.findOne({
            _id: bookingId,
            user: user._id
        });

        if (!booking) {
            return res.status(404).json({
                message: "Booking not found"
            });
        }

        if (booking.paymentStatus === "PAID") {
            return res.status(400).json({
                message: "Payment already completed"
            });
        }

        if (booking.razorpayOrderId !== razorpay_order_id) {
            return res.status(400).json({
                message: "Invalid order ID"
            });
        }

        const generatedSignature = crypto
            .createHmac("sha256", process.env.RAZORPAY_API_SECRET)
            .update(razorpay_order_id + "|" + razorpay_payment_id)
            .digest("hex");

        const signatureBuffer = Buffer.from(generatedSignature);
        const receivedBuffer = Buffer.from(razorpay_signature || "");

        if (
            signatureBuffer.length !== receivedBuffer.length ||
            !crypto.timingSafeEqual(signatureBuffer, receivedBuffer)
        ) {
            return res.status(400).json({
                message: "Invalid payment signature"
            });
        }

        const payment = await instance.payments.fetch(
            razorpay_payment_id
        );

        if (
            payment.order_id !== razorpay_order_id ||
            payment.status !== "captured"
        ) {
            return res.status(400).json({
                message: "Payment not captured"
            });
        }

        booking.paymentStatus = "PAID";
        booking.razorpayPaymentId = razorpay_payment_id;

        await booking.save();

        res.status(200).json({
            message: "Payment verified successfully",
            booking
        });

    } catch (error) {

        console.log("VERIFY PAYMENT ERROR:", error);

        res.status(500).json({
            message: error.message
        });

    }
};


module.exports = {
    createOrder,
    verifyPayment,
    setRazorpayInstance
};