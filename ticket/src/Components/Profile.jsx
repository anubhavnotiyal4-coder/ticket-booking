import React, { useEffect, useState } from "react";
import axios from "axios";

const Profile = () => {
    const [user, setUser] = useState(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");

    useEffect(() => {
        const getProfile = async () => {
            try {
                const token = localStorage.getItem("token");

                const response = await axios.get(
                   `${import.meta.env.VITE_API_URL}/user/profile`,
                    {
                        headers: {
                            Authorization: `Bearer ${token}`
                        }
                    }
                );

                setUser(response.data.data);
            } catch (err) {
                setError(
                    err.response?.data?.message || "Unable to fetch profile"
                );
            } finally {
                setLoading(false);
            }
        };

        getProfile();
    }, []);

    if (loading) {
        return (
            <div className="min-h-screen flex justify-center items-center bg-slate-100">
                <p className="text-slate-500 text-lg">Loading profile...</p>
            </div>
        );
    }

    if (error) {
        return (
            <div className="min-h-screen flex justify-center items-center bg-slate-100 p-5">
                <div className="bg-red-50 border border-red-200 text-red-600 px-6 py-4 rounded-lg">
                    {error}
                </div>
            </div>
        );
    }

    return (
        <div className="min-h-screen bg-slate-100">

            {/* Top navbar */}
            <nav className="bg-white shadow-sm">
                <div className="max-w-4xl mx-auto px-5 py-4 flex justify-between items-center">
                    <h1 className="text-xl font-bold text-blue-600">RailBook</h1>
                    <span className="text-sm text-slate-500">My Account</span>
                </div>
            </nav>

            {/* Page content: 1 column on mobile, 3 columns on desktop */}
            <div className="max-w-4xl mx-auto p-5 grid gap-6 md:grid-cols-3">

                {/* LEFT: profile summary card */}
                <div className="bg-white rounded-xl shadow-md p-6 text-center h-fit">
                    <div className="w-24 h-24 mx-auto rounded-full bg-blue-600 flex items-center justify-center">
                        <span className="text-4xl font-bold text-white">
                            {user.name.charAt(0).toUpperCase()}
                        </span>
                    </div>

                    <h2 className="mt-4 text-xl font-bold text-slate-800">
                        {user.name}
                    </h2>
                    <p className="text-sm text-slate-500 break-words">
                        {user.email}
                    </p>

                    <span className="inline-block mt-3 bg-green-100 text-green-700 text-xs font-medium px-3 py-1 rounded-full">
                        Verified Account
                    </span>

                    <button className="mt-6 w-full border border-red-300 text-red-600 hover:bg-red-50 font-medium py-2.5 rounded-lg transition">
                        Logout
                    </button>
                </div>

                {/* RIGHT: account details (takes 2 columns) */}
                <div className="md:col-span-2 bg-white rounded-xl shadow-md p-6 h-fit">
                    <h3 className="text-lg font-semibold text-slate-800 mb-4 border-b pb-3">
                        Account Details
                    </h3>

                    <div className="grid gap-4 sm:grid-cols-2">
                        <div>
                            <p className="text-xs uppercase tracking-wide text-slate-400">
                                Full Name
                            </p>
                            <p className="font-medium text-slate-800">
                                {user.name}
                            </p>
                        </div>

                        <div>
                            <p className="text-xs uppercase tracking-wide text-slate-400">
                                Email Address
                            </p>
                            <p className="font-medium text-slate-800 break-words">
                                {user.email}
                            </p>
                        </div>
                    </div>
                </div>

            </div>
        </div>
    );
};

export default Profile;