import React, { useState, createContext } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import axios from 'axios';
import { Train, User, Lock, ArrowRight, ShieldCheck } from 'lucide-react';

const cont = createContext();

const Login = ({ funcc, setIsAdmin }) => {

    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState("");

    const navigate = useNavigate();
    const location = useLocation();

    const go = async () => {

        try {
            setLoading(true);
            setError("");

            const response = await axios.post(
                `${import.meta.env.VITE_API_URL}/user/login`,
                {
                    email,
                    password
                }
            );

            const { token, role } = response.data;

            if (!token) {
                setError("Token not received from server.");
                return;
            }

            // ADMIN LOGIN
            if (role === "admin") {

                localStorage.removeItem("token");
                localStorage.setItem("adminToken", token);

                if (setIsAdmin) {
                    setIsAdmin(true);
                }

                navigate("/admin/dashboard", { replace: true });

            }

            // NORMAL USER LOGIN
            else {

                localStorage.removeItem("adminToken");
                localStorage.setItem("token", token);

                if (funcc) {
                    funcc(true);
                }

                navigate(location.state?.from || "/", {
                    replace: true
                });

            }

        } catch (error) {

            console.log("Login error:", error);

            setError(
                error.response?.data?.message ||
                error.message ||
                "Login failed. Please check your credentials."
            );

        } finally {

            setLoading(false);

        }
    };

    const labelClass = "block text-sm font-semibold text-slate-700 mb-1.5";

    const inputClass =
        "w-full rounded-lg border border-slate-300 bg-slate-50 pl-10 pr-4 py-2.5 text-slate-900 placeholder-slate-400 transition focus:bg-white focus:border-blue-900 focus:outline-none focus:ring-4 focus:ring-blue-900/10";

    return (

        <div className="min-h-screen flex items-center justify-center bg-slate-200 px-4 pt-28 pb-10">

            <div className="w-full max-w-4xl flex flex-col lg:flex-row rounded-3xl overflow-hidden shadow-2xl">

                {/* Left brand panel */}

                <div className="relative lg:w-5/12 bg-blue-950 text-white p-8 lg:p-12 flex flex-col justify-between overflow-hidden">

                    <div>

                        <div className="inline-flex items-center gap-2 rounded-full bg-white/10 px-4 py-1.5 text-sm font-medium">

                            <Train className="w-4 h-4 text-amber-400" />

                            <span>TrainGo</span>

                        </div>

                        <h2 className="mt-8 text-3xl lg:text-4xl font-bold leading-tight">

                            Welcome back, traveller.

                        </h2>

                        <p className="mt-4 max-w-sm text-blue-200 leading-relaxed">

                            Sign in to book tickets, check your PNR status and manage your journeys.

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

                {/* Login form panel */}

                <div className="relative lg:w-7/12 bg-white flex flex-col">

                    <div className="flex items-start justify-between gap-4 px-6 sm:px-10 pt-8 pb-6">

                        <div>

                            <p className="text-sm font-medium text-slate-500">

                                Passenger login

                            </p>

                            <h1 className="mt-1 text-2xl sm:text-3xl font-bold text-blue-950">

                                Sign in to your account

                            </h1>

                        </div>

                        <div className="hidden sm:flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-amber-400 text-blue-950">

                            <Train className="w-5 h-5" />

                        </div>

                    </div>

                    {/* Ticket tear line */}

                    <div className="relative">

                        <div className="border-t-2 border-dashed border-slate-300"></div>

                        <div className="absolute -left-3 -top-3 h-6 w-6 rounded-full bg-slate-200"></div>

                        <div className="absolute -right-3 -top-3 h-6 w-6 rounded-full bg-slate-200"></div>

                    </div>

                    <div className="px-6 sm:px-10 py-8 space-y-5 flex-1">

                        {/* Email */}

                        <div>

                            <label className={labelClass}>
                                Email
                            </label>

                            <div className="relative">

                                <span className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-slate-400">

                                    <User className="w-4 h-4" />

                                </span>

                                <input
                                    value={email}
                                    onChange={(e) => setEmail(e.target.value)}
                                    type="email"
                                    placeholder="Enter your email"
                                    className={inputClass}
                                />

                            </div>

                        </div>

                        {/* Password */}

                        <div>

                            <div className="flex items-center justify-between mb-1.5">

                                <label className="block text-sm font-semibold text-slate-700">

                                    Password

                                </label>

                                <span className="text-sm text-blue-900 font-medium hover:underline cursor-pointer">

                                    Forgot?

                                </span>

                            </div>

                            <div className="relative">

                                <span className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-slate-400">

                                    <Lock className="w-4 h-4" />

                                </span>

                                <input
                                    value={password}
                                    onChange={(e) => setPassword(e.target.value)}
                                    onKeyDown={(e) => e.key === 'Enter' && go()}
                                    type="password"
                                    placeholder="Enter your password"
                                    className={inputClass}
                                />

                            </div>

                        </div>

                        {/* Error */}

                        {error && (

                            <p className="rounded-lg border border-red-200 bg-red-50 px-4 py-2.5 text-center text-sm text-red-700">

                                {error}

                            </p>

                        )}

                        {/* Login button */}

                        <button
                            onClick={go}
                            disabled={loading}
                            className="w-full rounded-lg bg-amber-400 hover:bg-amber-500 disabled:bg-amber-200 disabled:cursor-not-allowed text-blue-950 font-bold py-3.5 shadow-sm transition flex items-center justify-center gap-2 cursor-pointer focus:outline-none focus:ring-4 focus:ring-amber-400/40"
                        >

                            <span>

                                {loading ? "Logging in..." : "Proceed to Booking"}

                            </span>

                            <ArrowRight className="w-4 h-4" />

                        </button>

                        <p className="text-center text-sm text-slate-600 pt-5 border-t border-slate-100">

                            Don't have an account?{" "}

                            <span
                                onClick={() => navigate("/Register")}
                                className="text-blue-900 font-semibold hover:underline cursor-pointer"
                            >

                                Register now

                            </span>

                        </p>

                        <div className="flex items-center justify-center gap-2 text-xs text-slate-500">

                            <ShieldCheck className="w-4 h-4 text-green-600" />

                            <span>

                                Safe & Secure 256-bit Encrypted Railway Portal

                            </span>

                        </div>

                    </div>

                    {/* Bottom stripe */}

                    <div className="h-2 bg-blue-950"></div>

                </div>

            </div>

        </div>

    );
};

export default Login;
export { cont };