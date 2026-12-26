
import React, { useEffect, useState } from 'react';
import axios from 'axios';
import {
    Users,
    Train,
    Ticket,
    IndianRupee,
    CalendarDays
} from 'lucide-react';

const Admindashboard = () => {

    const [users, setUsers] = useState([]);
    const [trains, setTrains] = useState([]);
    const [bookings, setBookings] = useState([]);
    const [loading, setLoading] = useState(true);

    const fetchDashboardData = async () => {
        try {
            const token = localStorage.getItem('adminToken');

            const config = {
                headers: {
                    Authorization: `Bearer ${token}`
                }
            };

            const [userRes, trainRes, bookingRes] = await Promise.all([
                axios.get(`${import.meta.env.VITE_API_URL}/admin/users`, config),
                axios.get(`${import.meta.env.VITE_API_URL}/admin/all`, config),
                axios.get(`${import.meta.env.VITE_API_URL}/admin/bookings`, config)
            ]);

            setUsers(
                Array.isArray(userRes.data)
                    ? userRes.data
                    : userRes.data.users || []
            );

            setTrains(
                Array.isArray(trainRes.data)
                    ? trainRes.data
                    : trainRes.data.trains || []
            );

            setBookings(
                Array.isArray(bookingRes.data)
                    ? bookingRes.data
                    : bookingRes.data.bookings || []
            );

        } catch (error) {
            console.log(error);
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchDashboardData();
    }, []);

    const totalRevenue = bookings.reduce((total, booking) => {
        return total + Number(booking.totalFare ?? booking.fare ?? 0);
    }, 0);

    const stats = [
        {
            title: 'Total Users',
            value: users.length,
            icon: <Users size={25} />,
            color: 'bg-blue-100 text-blue-600'
        },
        {
            title: 'Total Trains',
            value: trains.length,
            icon: <Train size={25} />,
            color: 'bg-purple-100 text-purple-600'
        },
        {
            title: 'Total Bookings',
            value: bookings.length,
            icon: <Ticket size={25} />,
            color: 'bg-green-100 text-green-600'
        },
        {
            title: 'Booking Value',
            value: `₹${totalRevenue.toLocaleString('en-IN')}`,
            icon: <IndianRupee size={25} />,
            color: 'bg-orange-100 text-orange-600'
        }
    ];

    if (loading) {
        return (
            <div className="min-h-screen flex items-center justify-center text-gray-500">
                Loading dashboard...
            </div>
        );
    }

    return (
        <div className="min-h-screen bg-slate-100 p-6">

            <div className="max-w-7xl mx-auto">

                {/* Header */}

                <div className="mb-8">
                    <h1 className="text-3xl font-bold text-slate-800">
                        Admin Dashboard
                    </h1>

                    <p className="text-gray-500 mt-2">
                        Welcome to RailBook administration.
                    </p>
                </div>

                {/* Statistics Cards */}

                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">

                    {stats.map((item, index) => (

                        <div
                            key={index}
                            className="bg-white p-6 rounded-xl shadow-sm border border-gray-100"
                        >

                            <div className="flex justify-between items-center">

                                <div>
                                    <p className="text-gray-500 text-sm">
                                        {item.title}
                                    </p>

                                    <h2 className="text-2xl font-bold text-slate-800 mt-2">
                                        {item.value}
                                    </h2>
                                </div>

                                <div className={`p-3 rounded-xl ${item.color}`}>
                                    {item.icon}
                                </div>

                            </div>

                        </div>

                    ))}

                </div>

                {/* Recent Bookings */}

                <div className="bg-white rounded-xl shadow-sm p-6">

                    <div className="flex justify-between items-center mb-6">

                        <div>
                            <h2 className="text-xl font-bold text-slate-800">
                                Recent Bookings
                            </h2>

                            <p className="text-sm text-gray-500 mt-1">
                                Latest railway reservations
                            </p>
                        </div>

                        <CalendarDays className="text-blue-600" size={25} />

                    </div>

                    {bookings.length === 0 ? (

                        <p className="text-center py-10 text-gray-500">
                            No bookings available.
                        </p>

                    ) : (

                        <div className="overflow-x-auto">

                            <table className="w-full text-left">

                                <thead className="bg-slate-100">

                                    <tr>
                                        <th className="p-4">PNR</th>
                                        <th className="p-4">Train</th>
                                        <th className="p-4">Route</th>
                                        <th className="p-4">Journey Date</th>
                                        <th className="p-4">Fare</th>
                                    </tr>

                                </thead>

                                <tbody>

                                    {[...bookings]
                                        .sort((a, b) =>
                                            new Date(b.createdAt || 0) -
                                            new Date(a.createdAt || 0)
                                        )
                                        .slice(0, 5)
                                        .map(booking => (

                                            <tr
                                                key={booking._id}
                                                className="border-b hover:bg-slate-50"
                                            >

                                                <td className="p-4 font-semibold text-blue-600">
                                                    {booking.pnr}
                                                </td>

                                                <td className="p-4">
                                                    {booking.trainName}
                                                </td>

                                                <td className="p-4">
                                                    {booking.from} → {booking.to}
                                                </td>

                                                <td className="p-4">
                                                    {booking.journeyDate
                                                        ? new Date(booking.journeyDate).toLocaleDateString()
                                                        : 'N/A'}
                                                </td>

                                                <td className="p-4 font-medium">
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

export default Admindashboard;
