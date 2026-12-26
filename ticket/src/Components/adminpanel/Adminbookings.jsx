
import React, { useState, useEffect } from 'react';
import axios from 'axios';

const AdminBookings = () => {

    const [bookings, setBookings] = useState([]);
    const [loading, setLoading] = useState(false);
    const [search, setSearch] = useState('');

    const fetchBookings = async () => {
        try {
            setLoading(true);

            const token = localStorage.getItem('adminToken');

            const { data } = await axios.get(
                `${import.meta.env.VITE_API_URL}/admin/bookings`,
                {
                    headers: {
                        Authorization: `Bearer ${token}`
                    }
                }
            );

            setBookings(
                Array.isArray(data) ? data : data.bookings || []
            );

        } catch (error) {
            console.log(error);
            alert(error.response?.data?.message || 'Failed to fetch bookings');
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchBookings();
    }, []);

    const filteredBookings = bookings.filter(booking => {

        const searchValue = search.toLowerCase();

        return (
            booking.pnr?.toLowerCase().includes(searchValue) ||
            booking.trainName?.toLowerCase().includes(searchValue) ||
            booking.trainNumber?.toString().includes(searchValue) ||
            booking.from?.toLowerCase().includes(searchValue) ||
            booking.to?.toLowerCase().includes(searchValue) ||
            booking.user?.name?.toLowerCase().includes(searchValue) ||
            booking.user?.email?.toLowerCase().includes(searchValue)
        );

    });

    return (
        <div className="min-h-screen bg-slate-100 p-6">

            <div className="max-w-7xl mx-auto">

                {/* Header */}

                <div className="mb-8">

                    <h1 className="text-3xl font-bold text-slate-800">
                        Booking Management
                    </h1>

                    <p className="text-gray-500 mt-2">
                        Monitor and manage all railway bookings.
                    </p>

                </div>

                {/* Statistics */}

                <div className="grid grid-cols-1 md:grid-cols-3 gap-5 mb-8">

                    <div className="bg-white p-6 rounded-xl shadow-sm">
                        <p className="text-gray-500 text-sm">
                            Total Bookings
                        </p>

                        <h2 className="text-3xl font-bold text-blue-600 mt-2">
                            {bookings.length}
                        </h2>
                    </div>

                    <div className="bg-white p-6 rounded-xl shadow-sm">
                        <p className="text-gray-500 text-sm">
                            Total Passengers
                        </p>

                        <h2 className="text-3xl font-bold text-green-600 mt-2">
                            {bookings.reduce(
                                (total, booking) =>
                                    total + (booking.passengers?.length || 0),
                                0
                            )}
                        </h2>
                    </div>

                    <div className="bg-white p-6 rounded-xl shadow-sm">
                        <p className="text-gray-500 text-sm">
                            Total Booking Value
                        </p>

                        <h2 className="text-3xl font-bold text-purple-600 mt-2">
                            ₹{bookings.reduce(
                                (total, booking) =>
                                    total + (Number(booking.totalFare) || Number(booking.fare) || 0),
                                0
                            )}
                        </h2>
                    </div>

                </div>

                {/* Booking Table */}

                <div className="bg-white p-6 rounded-xl shadow-sm">

                    <div className="flex flex-col md:flex-row justify-between gap-4 mb-6">

                        <h2 className="text-xl font-semibold text-slate-800">
                            All Bookings
                        </h2>

                        <input
                            type="text"
                            placeholder="Search PNR, train, user..."
                            value={search}
                            onChange={(e) => setSearch(e.target.value)}
                            className="border border-gray-300 rounded-lg px-4 py-2 outline-none focus:ring-2 focus:ring-blue-500"
                        />

                    </div>

                    {loading ? (

                        <p className="text-center py-10 text-gray-500">
                            Loading bookings...
                        </p>

                    ) : filteredBookings.length === 0 ? (

                        <p className="text-center py-10 text-gray-500">
                            No bookings found.
                        </p>

                    ) : (

                        <div className="overflow-x-auto">

                            <table className="w-full text-left">

                                <thead className="bg-slate-100">

                                    <tr>
                                        <th className="p-4">PNR</th>
                                        <th className="p-4">User</th>
                                        <th className="p-4">Train</th>
                                        <th className="p-4">Route</th>
                                        <th className="p-4">Journey Date</th>
                                        <th className="p-4">Passengers</th>
                                        <th className="p-4">Fare</th>
                                    </tr>

                                </thead>

                                <tbody>

                                    {filteredBookings.map(booking => (

                                        <tr
                                            key={booking._id}
                                            className="border-b hover:bg-slate-50"
                                        >

                                            <td className="p-4 font-semibold text-blue-600">
                                                {booking.pnr}
                                            </td>

                                            <td className="p-4">

                                                <p className="font-medium">
                                                    {booking.user?.name || 'N/A'}
                                                </p>

                                                <p className="text-xs text-gray-500">
                                                    {booking.user?.email || 'N/A'}
                                                </p>

                                            </td>

                                            <td className="p-4">

                                                <p className="font-medium">
                                                    {booking.trainName}
                                                </p>

                                                <p className="text-xs text-gray-500">
                                                    {booking.trainNumber}
                                                </p>

                                            </td>

                                            <td className="p-4 text-sm">
                                                {booking.from} → {booking.to}
                                            </td>

                                            <td className="p-4 text-sm">
                                                {booking.journeyDate
                                                    ? new Date(booking.journeyDate).toLocaleDateString()
                                                    : 'N/A'}
                                            </td>

                                            <td className="p-4 text-center">
                                                {booking.passengers?.length || 0}
                                            </td>

                                            <td className="p-4 font-semibold">
                                                ₹{booking.totalFare ?? booking.fare ?? 0}
                                            </td>

                                        </tr>

                                    ))}

                                </tbody>

                            </table>

                        </div>

                    )}

                </div>

            </div>

        </div>
    );
};

export default AdminBookings;
