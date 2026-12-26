import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { MapPin, Calendar, Search, ShieldCheck, Clock, Ticket } from 'lucide-react';
import Trains from './Train'

const Home = () => {

    const cities = [
        "Delhi", "Mumbai", "Chandigarh", "Amritsar",
        "Ludhiana", "Jalandhar", "Jaipur", "Lucknow",
        "Kanpur", "Agra", "Varanasi", "Ahmedabad",
        "Bhopal", "Indore", "Hyderabad", "Bengaluru",
        "Chennai", "Kolkata", "Pune", "Patna"
    ];

    const days = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];

    const [from, setfrom] = useState("Amritsar");
    const [to, setto] = useState("Mumbai");
    const [date, setdate] = useState("");
    const [allTrains, setAllTrains] = useState([]);
    const [trains, setTrains] = useState([]);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState("");
    const [searched, setSearched] = useState(false);
    useEffect(() => {
        const fetchTrains = async () => {
            try {
                setLoading(true);

                const response = await axios.get(
                    `${import.meta.env.VITE_API_URL}/train/all`
                );

                const data = response.data;


                const trainData = Array.isArray(data)
                    ? data
                    : data.trains || data.data || [];

                setAllTrains(trainData);


            } catch (err) {
                setError(
                    err.response?.data?.message ||
                    "Unable to fetch trains from server"
                )
            } finally {
                setLoading(false);
            }
        };

        fetchTrains();

    }, []);

    const send = () => {

        if (!date) {
            setError("Please select your journey date");
            return;
        }

        if (from === to) {
            setError("Source and destination cannot be the same");
            return;
        }
        const today = new Date()

        today.setHours(0, 0, 0, 0)

        const selectedDate = new Date(`${date}T00:00:00`);
        if (selectedDate < today) {
            setError("Please select a valid journey date");
            return;
        }
        const day = days[selectedDate.getDay()];

        setError("");
        setSearched(true);

        const filteredTrains = allTrains.filter((train) => {

            return (
                train.from?.toLowerCase() === from.toLowerCase() &&
                train.to?.toLowerCase() === to.toLowerCase() &&
                train.runsOn?.includes(day)
            );

        });

        setTrains(filteredTrains);

    };
    const fieldBox =
        "flex-1 w-full flex items-center gap-3 px-4 py-3 rounded-xl border border-slate-200 bg-white hover:border-blue-400 focus-within:border-blue-500 focus-within:ring-4 focus-within:ring-blue-100 transition";

    return (
        <div className="min-h-screen bg-slate-50">
            <div className="relative overflow-hidden bg-gradient-to-br from-slate-900 via-blue-900 to-blue-700 pt-28 pb-36 px-5 text-center">
                <div className="absolute -top-24 -left-24 w-80 h-80 bg-blue-500/20 rounded-full blur-3xl"></div>
                <div className="absolute -bottom-24 -right-24 w-96 h-96 bg-indigo-400/20 rounded-full blur-3xl"></div>
                <div className="relative">
                    <span className="inline-block bg-white/10 text-blue-100 text-xs font-medium tracking-wider uppercase px-4 py-1.5 rounded-full border border-white/20">
                        Fast &amp; simple train booking
                    </span>

                    <h1 className="mt-5 text-4xl md:text-5xl font-extrabold text-white leading-tight">
                        Where do you want to <span className="text-blue-300">travel</span> today?
                    </h1>

                    <p className="mt-4 text-blue-100/90 text-base md:text-lg max-w-xl mx-auto">
                        Search trains across India, pick your date and book your seat in minutes.
                    </p>
                </div>
            </div>

            {/* SEARCH CARD (overlaps the hero) */}
            <div className="relative max-w-5xl mx-auto -mt-20 px-4">
                <div className="bg-white rounded-2xl shadow-2xl shadow-slate-300/50 border border-slate-100 p-4 md:p-5">

                    <div className="flex flex-col md:flex-row items-stretch gap-3">

                        {/* FROM */}
                        <div className={fieldBox}>
                            <div className="bg-blue-50 p-2.5 rounded-lg">
                                <MapPin className="w-5 h-5 text-blue-600" />
                            </div>
                            <div className="flex-1">
                                <p className="text-[11px] font-semibold text-slate-400 uppercase tracking-wider">
                                    From
                                </p>
                                <select
                                    value={from}
                                    onChange={(e) => setfrom(e.target.value)}
                                    className="w-full bg-transparent font-bold text-slate-800 text-base outline-none cursor-pointer"
                                >
                                    {cities.map((city) => (
                                        <option key={city} value={city}>
                                            {city}
                                        </option>
                                    ))}
                                </select>
                            </div>
                        </div>

                        {/* TO */}
                        <div className={fieldBox}>
                            <div className="bg-blue-50 p-2.5 rounded-lg">
                                <MapPin className="w-5 h-5 text-blue-600" />
                            </div>
                            <div className="flex-1">
                                <p className="text-[11px] font-semibold text-slate-400 uppercase tracking-wider">
                                    To
                                </p>
                                <select
                                    value={to}
                                    onChange={(e) => setto(e.target.value)}
                                    className="w-full bg-transparent font-bold text-slate-800 text-base outline-none cursor-pointer"
                                >
                                    {cities.map((city) => (
                                        <option key={city} value={city}>
                                            {city}
                                        </option>
                                    ))}
                                </select>
                            </div>
                        </div>

                        {/* DATE */}
                        <div className={fieldBox}>
                            <div className="bg-blue-50 p-2.5 rounded-lg">
                                <Calendar className="w-5 h-5 text-blue-600" />
                            </div>
                            <div className="flex-1">
                                <p className="text-[11px] font-semibold text-slate-400 uppercase tracking-wider">
                                    Journey Date
                                </p>
                                <input
                                    type="date"
                                    min={new Date().toLocaleDateString("en-CA")}
                                    value={date}
                                    onChange={(e) => setdate(e.target.value)}
                                    className="w-full bg-transparent font-bold text-slate-800 text-base outline-none cursor-pointer"
                                />
                            </div>
                        </div>

                        {/* SEARCH BUTTON */}
                        <button
                            onClick={send}
                            disabled={loading}
                            className="w-full md:w-auto px-8 py-4 bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-700 hover:to-indigo-700 disabled:opacity-60 disabled:cursor-not-allowed text-white font-bold rounded-xl flex items-center justify-center gap-2 shadow-lg shadow-blue-300/50 transition cursor-pointer"
                        >
                            <Search className="w-5 h-5" />
                            <span>Search</span>
                        </button>

                    </div>

                    {error && (
                        <div className="mt-4 bg-red-50 border border-red-200 text-red-600 text-sm px-4 py-3 rounded-lg">
                            {error}
                        </div>
                    )}

                </div>
            </div>

            {/* Loading */}
            {loading && (
                <div className="flex justify-center items-center gap-3 mt-12 text-blue-600">
                    <div className="w-5 h-5 border-2 border-blue-600 border-t-transparent rounded-full animate-spin"></div>
                    <p className="font-medium">Loading trains...</p>
                </div>
            )}

            {/* No trains found */}
            {!loading && searched && !error && trains.length === 0 && (
                <div className="max-w-xl mx-auto mt-12 px-4">
                    <div className="bg-white border border-slate-200 rounded-2xl shadow-sm p-10 text-center">
                        <div className="w-14 h-14 mx-auto rounded-full bg-slate-100 flex items-center justify-center">
                            <Search className="w-6 h-6 text-slate-400" />
                        </div>
                        <p className="mt-4 text-lg font-semibold text-slate-700">
                            No trains found
                        </p>
                        <p className="text-slate-500 text-sm mt-1">
                            No trains found for this route and date.
                        </p>
                    </div>
                </div>
            )}

            {/* Train results */}
            {!loading && trains.length > 0 && (
                <div className="max-w-5xl mx-auto px-4 mt-12 pb-12">
                    <Trains trains={trains} datee={date} />
                </div>
            )}

            {/* Info sections: shown only before the first search */}
            {!searched && !loading && (
                <div className="max-w-5xl mx-auto px-4 mt-16 pb-16">

                    <h2 className="text-2xl font-bold text-slate-800 text-center">
                        Why book with RailBook?
                    </h2>
                    <p className="text-slate-500 text-center mt-2">
                        Everything you need for a smooth journey
                    </p>

                    <div className="mt-8 grid gap-5 md:grid-cols-3">

                        <div className="bg-white rounded-2xl border border-slate-200 p-6 hover:shadow-lg hover:-translate-y-1 transition">
                            <div className="w-12 h-12 rounded-xl bg-blue-50 flex items-center justify-center">
                                <Ticket className="w-6 h-6 text-blue-600" />
                            </div>
                            <p className="mt-4 font-semibold text-slate-800 text-lg">Easy Booking</p>
                            <p className="text-sm text-slate-500 mt-1">
                                Book your tickets in just a few clicks
                            </p>
                        </div>

                        <div className="bg-white rounded-2xl border border-slate-200 p-6 hover:shadow-lg hover:-translate-y-1 transition">
                            <div className="w-12 h-12 rounded-xl bg-indigo-50 flex items-center justify-center">
                                <Clock className="w-6 h-6 text-indigo-600" />
                            </div>
                            <p className="mt-4 font-semibold text-slate-800 text-lg">Save Time</p>
                            <p className="text-sm text-slate-500 mt-1">
                                Find trains by route and day instantly
                            </p>
                        </div>

                        <div className="bg-white rounded-2xl border border-slate-200 p-6 hover:shadow-lg hover:-translate-y-1 transition">
                            <div className="w-12 h-12 rounded-xl bg-green-50 flex items-center justify-center">
                                <ShieldCheck className="w-6 h-6 text-green-600" />
                            </div>
                            <p className="mt-4 font-semibold text-slate-800 text-lg">Secure Travel</p>
                            <p className="text-sm text-slate-500 mt-1">
                                Your account and bookings stay protected
                            </p>
                        </div>

                    </div>

                    {/* How it works */}
                    <div className="mt-16 bg-white rounded-2xl border border-slate-200 p-8">
                        <h2 className="text-xl font-bold text-slate-800 text-center">
                            How it works
                        </h2>

                        <div className="mt-8 grid gap-6 md:grid-cols-3 text-center">
                            <div>
                                <div className="w-10 h-10 mx-auto rounded-full bg-blue-600 text-white font-bold flex items-center justify-center">1</div>
                                <p className="mt-3 font-semibold text-slate-800">Search</p>
                                <p className="text-sm text-slate-500 mt-1">Choose your route and journey date</p>
                            </div>
                            <div>
                                <div className="w-10 h-10 mx-auto rounded-full bg-blue-600 text-white font-bold flex items-center justify-center">2</div>
                                <p className="mt-3 font-semibold text-slate-800">Select</p>
                                <p className="text-sm text-slate-500 mt-1">Pick the train that suits you</p>
                            </div>
                            <div>
                                <div className="w-10 h-10 mx-auto rounded-full bg-blue-600 text-white font-bold flex items-center justify-center">3</div>
                                <p className="mt-3 font-semibold text-slate-800">Book</p>
                                <p className="text-sm text-slate-500 mt-1">Confirm your seat and travel</p>
                            </div>
                        </div>
                    </div>

                </div>
            )}

        </div>
    );
};

export default Home;