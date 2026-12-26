import React, { useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import axios from "axios";

const Confirmbooking = () => {

    const location = useLocation();
    const navigate = useNavigate();

    const { bookingData, train } = location.state || {};

    const [loading, setLoading] = useState(false);
    const [error, setError] = useState("");

    if (!bookingData || !train) {
        return <h2>Booking details not found.</h2>;
    }

    const {
        from,
        to,
        journeyDate,
        travelClass,
        passengers,
        contact
    } = bookingData;

    const fare = Number(train.fare || 0);
    const totalFare = fare * passengers.length;

    async function loadRazorpay() {

        return new Promise((resolve) => {

            const script = document.createElement("script");

            script.src = "https://checkout.razorpay.com/v1/checkout.js";

            script.onload = () => resolve(true);
            script.onerror = () => resolve(false);

            document.body.appendChild(script);

        });
    }

    async function handlePayment() {

        try {

            setLoading(true);
            setError("");

            const token = localStorage.getItem("token");

            if (!token) {
                navigate("/login");
                return;
            }

            const bookingResponse = await axios.post(
                `${import.meta.env.VITE_API_URL}/user/book-ticket`,
                bookingData,
                {
                    headers: {
                        Authorization: `Bearer ${token}`
                    }
                }
            );

            const booking = bookingResponse.data.booking;
            const bookingId = booking._id;

            const orderResponse = await axios.post(
                `${import.meta.env.VITE_API_URL}/payment/create-order`,
                { bookingId },
                {
                    headers: {
                        Authorization: `Bearer ${token}`
                    }
                }
            );

            const order = orderResponse.data.order;

            const razorpayKey = import.meta.env.VITE_RAZORPAY_API_KEY;

            console.log("RAZORPAY KEY:", razorpayKey);
            console.log("RAZORPAY ORDER:", order);

            if (!razorpayKey) {
                throw new Error("Razorpay Key ID is missing. Check frontend .env file.");
            }

            const loaded = await loadRazorpay();

            if (!loaded) {
                throw new Error("Razorpay SDK failed to load.");
            }

            const options = {

                key: razorpayKey,

                amount: order.amount,

                currency: order.currency,

                name: "RailBook",

                description: "Train Ticket Booking",

                order_id: order.id,

                handler: async function (response) {

                    try {

                        const verifyResponse = await axios.post(
                            `${import.meta.env.VITE_API_URL}/payment/verify-payment`,
                            {
                                bookingId,
                                razorpay_order_id: response.razorpay_order_id,
                                razorpay_payment_id: response.razorpay_payment_id,
                                razorpay_signature: response.razorpay_signature
                            },
                            {
                                headers: {
                                    Authorization: `Bearer ${token}`
                                }
                            }
                        );

                        if (verifyResponse.data.booking.paymentStatus === "PAID") {
                            navigate("/mybookings");
                        }

                    } catch (err) {

                        console.error("PAYMENT VERIFICATION ERROR:", err);

                        setError(
                            err.response?.data?.message ||
                            "Payment verification failed."
                        );

                    }

                }

            };

            const paymentObject = new window.Razorpay(options);

            paymentObject.on("payment.failed", function (response) {

                console.error("PAYMENT FAILED:", response.error);

                setError(
                    response.error.description || "Payment failed."
                );

            });

            paymentObject.open();

        } catch (err) {

            console.error("PAYMENT ERROR:", err);

            setError(
                err.response?.data?.message ||
                err.message ||
                "Something went wrong."
            );

        } finally {

            setLoading(false);

        }

    }

    return (

        <div className="max-w-2xl mx-auto my-8 py-20 p-6 bg-white shadow-lg rounded-xl">

            <h2 className="text-2xl font-bold mb-5">
                Confirm Your Booking
            </h2>

            <div className="space-y-3">

                <p><b>Train:</b> {train.trainName}</p>

                <p><b>From:</b> {from}</p>

                <p><b>To:</b> {to}</p>

                <p><b>Journey Date:</b> {journeyDate}</p>

                <p><b>Class:</b> {travelClass}</p>

                <p><b>Passengers:</b> {passengers.length}</p>

                <p><b>Phone:</b> {contact.phone}</p>

                <p><b>Email:</b> {contact.email}</p>

            </div>

            <hr className="my-5" />

            <h3 className="text-xl font-bold">
                Fare Details
            </h3>

            <p className="mt-3">
                Fare per passenger: ₹{fare}
            </p>

            <p>
                Total passengers: {passengers.length}
            </p>

            <h2 className="text-2xl font-bold mt-3">
                Total: ₹{totalFare}
            </h2>

            {error && (
                <p className="text-red-600 mt-4">{error}</p>
            )}

            <button
                onClick={handlePayment}
                disabled={loading}
                className="w-full mt-6 bg-orange-500 hover:bg-orange-600 disabled:bg-gray-400 text-white font-bold py-3 rounded-lg"
            >
                {loading ? "Processing..." : `Pay ₹${totalFare} Now`}
            </button>

        </div>

    );
};

export default Confirmbooking;