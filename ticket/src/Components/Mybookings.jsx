import React, { useEffect, useState } from "react";
import axios from "axios";

const Mybookings = () => {

    const [bookings, setBookings] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");

    useEffect(() => {

        const fetchBookings = async () => {

            const token = localStorage.getItem("token");

            if (!token) {
                setError("Please login to view your bookings.");
                setLoading(false);
                return;
            }

            try {

                const response = await axios.get(
                    `${import.meta.env.VITE_API_URL}/user/my-bookings`,
                    {
                        headers: {
                            Authorization: `Bearer ${token}`
                        }
                    }
                );

                setBookings(response.data.bookings || []);

            } catch (err) {

                console.error("My bookings error:", err.response?.data || err);

                setError(
                    err.response?.data?.message ||
                    "Unable to fetch your bookings."
                );

            } finally {
                setLoading(false);
            }
        };

        fetchBookings();

    }, []);

    if (loading) {
        return (
            <div className="min-h-screen flex justify-center items-center bg-slate-100">
                <p className="text-lg font-semibold text-blue-900">
                    Loading your bookings...
                </p>
            </div>
        );
    }

    if (error) {
        return (
            <div className="min-h-screen flex justify-center items-center bg-slate-100 px-4">
                <div className="bg-white shadow-lg rounded-xl p-8 text-center">
                    <h2 className="text-xl font-bold text-red-600">
                        {error}
                    </h2>
                </div>
            </div>
        );
    }

    return (

        <div className="min-h-screen bg-slate-100 py-20 px-4 sm:px-8">

            <div className="max-w-5xl mx-auto">

                <div className="mb-8">

                    <h1 className="text-3xl font-extrabold text-slate-900">
                        My Bookings
                    </h1>

                    <p className="text-slate-500 mt-2">
                        View and manage your train reservations.
                    </p>

                    <p className="mt-3 font-semibold text-blue-800">
                        Total Bookings: {bookings.length}
                    </p>

                </div>

                {bookings.length === 0 ? (

                    <div className="bg-white rounded-xl shadow-md p-10 text-center">

                        <h2 className="text-xl font-bold text-slate-800">
                            No bookings found
                        </h2>

                        <p className="text-slate-500 mt-2">
                            You haven't booked any train tickets yet.
                        </p>

                    </div>

                ) : (

                    <div className="flex flex-col gap-6">

                        {bookings.map((booking) => (

                            <div
                                key={booking._id}
                                className="bg-white rounded-2xl shadow-md border border-slate-200 overflow-hidden"
                            >

                                {/* Header */}

                                <div className="bg-blue-900 text-white p-5 flex flex-col sm:flex-row sm:justify-between sm:items-center gap-3">

                                    <div>

                                        <p className="text-blue-200 text-sm">
                                            RailBook
                                        </p>

                                        <h2 className="text-xl font-bold">
                                            {booking.trainName}
                                        </h2>

                                        <p className="text-sm text-blue-200">
                                            Train No: {booking.trainNumber}
                                        </p>

                                    </div>

                                    <div className="bg-white text-blue-900 px-4 py-2 rounded-lg">

                                        <p className="text-xs font-semibold">
                                            PNR NUMBER
                                        </p>

                                        <p className="font-bold">
                                            {booking.pnr}
                                        </p>

                                    </div>

                                </div>

                                {/* Journey Details */}

                                <div className="p-5">

                                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-5">

                                        <div>
                                            <p className="text-sm text-slate-500">
                                                From
                                            </p>

                                            <p className="text-lg font-bold text-slate-900">
                                                {booking.from}
                                            </p>

                                            <p className="text-sm text-slate-600">
                                                {booking.departure}
                                            </p>
                                        </div>

                                        <div className="flex items-center justify-center text-2xl text-blue-700">
                                            →
                                        </div>

                                        <div>
                                            <p className="text-sm text-slate-500">
                                                To
                                            </p>

                                            <p className="text-lg font-bold text-slate-900">
                                                {booking.to}
                                            </p>

                                            <p className="text-sm text-slate-600">
                                                {booking.arrival}
                                            </p>
                                        </div>

                                    </div>

                                    <div className="grid grid-cols-2 sm:grid-cols-3 gap-4 mt-6 border-t border-slate-200 pt-5">

                                        <div>
                                            <p className="text-sm text-slate-500">
                                                Journey Date
                                            </p>

                                            <p className="font-semibold text-slate-900">
                                                {booking.journeyDate
                                                    ? new Date(booking.journeyDate).toLocaleDateString("en-IN")
                                                    : "-"}
                                            </p>
                                        </div>

                                        <div>
                                            <p className="text-sm text-slate-500">
                                                Travel Class
                                            </p>

                                            <p className="font-semibold text-slate-900">
                                                {booking.travelClass}
                                            </p>
                                        </div>

                                        <div>
                                            <p className="text-sm text-slate-500">
                                                Total Fare
                                            </p>

                                            <p className="font-bold text-emerald-700 text-lg">
                                                ₹{booking.totalFare}
                                            </p>
                                        </div>

                                    </div>

                                    {/* Passenger Details */}

                                    <div className="mt-6 border-t border-slate-200 pt-5">

                                        <h3 className="font-bold text-slate-900 mb-4">
                                            Passenger Details ({booking.passengers?.length || 0})
                                        </h3>

                                        <div className="flex flex-col gap-3">

                                            {booking.passengers?.map((passenger, index) => (

                                                <div
                                                    key={index}
                                                    className="bg-slate-50 border border-slate-200 rounded-lg p-4 grid grid-cols-2 sm:grid-cols-3 gap-3"
                                                >

                                                    <div>
                                                        <p className="text-xs text-slate-500">
                                                            Passenger
                                                        </p>

                                                        <p className="font-semibold text-slate-800">
                                                            {passenger.name}
                                                        </p>
                                                    </div>

                                                    <div>
                                                        <p className="text-xs text-slate-500">
                                                            Age
                                                        </p>

                                                        <p className="font-semibold text-slate-800">
                                                            {passenger.age}
                                                        </p>
                                                    </div>

                                                    <div>
                                                        <p className="text-xs text-slate-500">
                                                            Gender
                                                        </p>

                                                        <p className="font-semibold text-slate-800 capitalize">
                                                            {passenger.gender}
                                                        </p>
                                                    </div>

                                                </div>

                                            ))}

                                        </div>

                                    </div>

                                    {/* Contact Details */}

                                    <div className="mt-6 border-t border-slate-200 pt-5">

                                        <h3 className="font-bold text-slate-900 mb-3">
                                            Contact Details
                                        </h3>

                                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">

                                            <div>
                                                <p className="text-xs text-slate-500">
                                                    Phone
                                                </p>

                                                <p className="font-semibold">
                                                    {booking.contact?.phone || "-"}
                                                </p>
                                            </div>

                                            <div>
                                                <p className="text-xs text-slate-500">
                                                    Email
                                                </p>

                                                <p className="font-semibold break-all">
                                                    {booking.contact?.email || "-"}
                                                </p>
                                            </div>

                                        </div>

                                    </div>

                                </div>

                            </div>

                        ))}

                    </div>

                )}

            </div>

        </div>
    );
};

export default Mybookings;