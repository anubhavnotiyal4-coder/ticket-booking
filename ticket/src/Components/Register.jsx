import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import axios from "axios";
import toast from "react-hot-toast";

const Register = () => {
    const navigate = useNavigate();

    const [form, setForm] = useState({
        username: "",
        age: "",
        email: "",
        gender: "",
        password: "",
        phone: "",
        address: "",
    });

    const [loading, setLoading] = useState(false);
    const [error, setError] = useState("");

    const handleChange = (e) => {
        setForm({ ...form, [e.target.name]: e.target.value });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();

        try {
            setLoading(true);
            setError("");

            const response = await axios.post(
                `${import.meta.env.VITE_API_URL}/user/register`,
                {
                    name: form.username,
                    age: Number(form.age),
                    email: form.email,
                    gender: form.gender,
                    password: form.password,
                    phone: form.phone,
                    address: form.address,
                }
            );

            toast.success(response.data.message || "Registration successful!");

            navigate("/login");

        } catch (error) {
            const message =
                error.response?.data?.message ||
                "Registration failed. Please try again.";
            setError(message);
            toast.error(message);
        } finally {
            setLoading(false);
        }
    };

    // Only styling below: shared class strings so the JSX stays short
    const labelClass = "block text-sm font-semibold text-slate-700 mb-1.5";
    const inputClass =
        "w-full rounded-lg border border-slate-300 bg-slate-50 px-3.5 py-2.5 text-slate-900 placeholder-slate-400 transition focus:bg-white focus:border-blue-900 focus:outline-none focus:ring-4 focus:ring-blue-900/10";

    return (
        <div className="min-h-screen flex items-center justify-center bg-slate-200 px-4 pt-28 pb-10">
            <div className="w-full max-w-5xl flex flex-col lg:flex-row rounded-3xl overflow-hidden shadow-2xl">

                {/* Left brand panel */}
                <div className="relative lg:w-5/12 bg-blue-950 text-white p-8 lg:p-12 flex flex-col justify-between overflow-hidden">
                    <div>
                        <div className="inline-flex items-center gap-2 rounded-full bg-white/10 px-4 py-1.5 text-sm font-medium">
                            <span>🚆</span>
                            <span>TrainGo</span>
                        </div>

                        <h2 className="mt-8 text-3xl lg:text-4xl font-bold leading-tight">
                            Your next journey starts with one account.
                        </h2>
                        <p className="mt-4 max-w-sm text-blue-200 leading-relaxed">
                            Register once to book, view and manage your train tickets from anywhere.
                        </p>
                    </div>

                    {/* Railway track decoration */}
                    <div className="relative mt-10 lg:mt-0 h-16" aria-hidden="true">
                        <div
                            className="absolute inset-x-0 bottom-0 h-8 opacity-40"
                            style={{
                                backgroundImage:
                                    "repeating-linear-gradient(90deg, #fbbf24 0, #fbbf24 6px, transparent 6px, transparent 28px)",
                            }}
                        ></div>
                        <div className="absolute inset-x-0 bottom-5 h-1 bg-blue-200/70 rounded"></div>
                        <div className="absolute inset-x-0 bottom-1 h-1 bg-blue-200/70 rounded"></div>
                    </div>
                </div>


                <div className="relative lg:w-7/12 bg-white">

                    <div className="flex items-start justify-between gap-4 px-6 sm:px-10 pt-8 pb-6">
                        <div>
                            <p className="text-sm font-medium text-slate-500">New passenger</p>
                            <h1 className="mt-1 text-2xl sm:text-3xl font-bold text-blue-950">
                                Passenger Registration
                            </h1>
                        </div>
                        <div className="hidden sm:block rounded-md bg-amber-400 px-3 py-1 text-xs font-bold text-blue-950">
                            FREE
                        </div>
                    </div>

                    {/* Ticket tear line with side notches */}
                    <div className="relative">
                        <div className="border-t-2 border-dashed border-slate-300"></div>
                        <div className="absolute -left-3 -top-3 h-6 w-6 rounded-full bg-slate-200"></div>
                        <div className="absolute -right-3 -top-3 h-6 w-6 rounded-full bg-slate-200"></div>
                    </div>

                    <form onSubmit={handleSubmit} className="px-6 sm:px-10 py-8 space-y-5">

                        <div>
                            <label className={labelClass}>
                                Passenger Name
                            </label>
                            <input
                                type="text"
                                name="username"
                                placeholder="Enter username"
                                value={form.username}
                                onChange={handleChange}
                                required
                                className={inputClass}
                            />
                        </div>

                        <div className="grid grid-cols-3 gap-4">
                            <div className="col-span-1">
                                <label className={labelClass}>
                                    Age
                                </label>
                                <input
                                    type="number"
                                    name="age"
                                    placeholder="Age"
                                    min="1"
                                    max="120"
                                    value={form.age}
                                    onChange={handleChange}
                                    required
                                    className={inputClass}
                                />
                            </div>

                            <div className="col-span-2">
                                <label className={labelClass}>
                                    Gender
                                </label>
                                <select
                                    name="gender"
                                    value={form.gender}
                                    onChange={handleChange}
                                    required
                                    className={inputClass}
                                >
                                    <option value="">Select</option>
                                    <option value="male">Male</option>
                                    <option value="female">Female</option>
                                    <option value="other">Other</option>
                                </select>
                            </div>
                        </div>

                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                            <div>
                                <label className={labelClass}>
                                    Email
                                </label>
                                <input
                                    type="email"
                                    name="email"
                                    placeholder="you@example.com"
                                    value={form.email}
                                    onChange={handleChange}
                                    required
                                    className={inputClass}
                                />
                            </div>

                            <div>
                                <label className={labelClass}>
                                    Phone Number
                                </label>
                                <input
                                    type="tel"
                                    name="phone"
                                    placeholder="Enter phone number"
                                    value={form.phone}
                                    onChange={handleChange}
                                    required
                                    className={inputClass}
                                />
                            </div>
                        </div>

                        <div>
                            <label className={labelClass}>
                                Address
                            </label>
                            <textarea
                                name="address"
                                placeholder="Enter your full address"
                                value={form.address}
                                onChange={handleChange}
                                required
                                rows="3"
                                className={inputClass + " resize-none"}
                            />
                        </div>

                        <div>
                            <label className={labelClass}>
                                Password
                            </label>
                            <input
                                type="password"
                                name="password"
                                placeholder="Create password"
                                value={form.password}
                                onChange={handleChange}
                                required
                                minLength={6}
                                className={inputClass}
                            />
                        </div>

                        {error && (
                            <p className="rounded-lg border border-red-200 bg-red-50 px-4 py-2.5 text-center text-sm text-red-700">
                                {error}
                            </p>
                        )}

                        <button
                            type="submit"
                            disabled={loading}
                            className="w-full rounded-lg bg-amber-400 hover:bg-amber-500 disabled:bg-amber-200 disabled:cursor-not-allowed text-blue-950 font-bold py-3.5 shadow-sm transition focus:outline-none focus:ring-4 focus:ring-amber-400/40"
                        >
                            {loading ? "Registering..." : "Register & Start Booking"}
                        </button>

                        <p className="text-center text-sm text-slate-600">
                            Already registered?{" "}
                            <Link to="/login" className="text-blue-900 font-semibold hover:underline">
                                Login
                            </Link>
                        </p>

                    </form>

                    {/* Ticket bottom stripe */}
                    <div className="h-2 bg-blue-950"></div>
                </div>
            </div>
        </div>
    );
};

export default Register;