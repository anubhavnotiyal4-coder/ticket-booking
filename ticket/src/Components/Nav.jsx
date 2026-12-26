import React from 'react';
import {
    Train,
    Ticket,
    User,
    CircleUserRound,
    LogOut
} from 'lucide-react';

import { Link, NavLink, useNavigate } from "react-router-dom";

const Nav = ({ log, setlog }) => {

    const navigate = useNavigate();

    const handleLogout = () => {
        localStorage.removeItem("token");
        setlog(false);
        navigate("/");
    };

    // Shared style for the 3 nav links. NavLink tells us if the page is active.
    const linkStyle = ({ isActive }) =>
        `flex items-center gap-2 px-3 sm:px-3.5 py-2 rounded-lg text-sm transition-colors ${
            isActive
                ? "text-blue-600 bg-blue-50 font-semibold"
                : "text-gray-600 font-medium hover:text-blue-600 hover:bg-gray-50"
        }`;

    return (
        <nav className="w-full bg-white/95 backdrop-blur border-b border-gray-200 shadow-sm fixed top-0 left-0 z-50">

            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

                <div className="flex items-center justify-between h-16">

                    {/* Logo */}
                    <Link to="/" className="flex items-center gap-2.5">

                        <div className="bg-blue-600 text-white p-2 rounded-lg shadow-sm">
                            <Train className="w-5 h-5" />
                        </div>

                        <div className="flex flex-col">
                            <span className="text-xl font-bold tracking-tight text-gray-900 leading-none">
                                RAIL<span className="text-blue-600">BOOK</span>
                            </span>

                            <span className="hidden sm:block text-[10px] font-medium text-gray-400 tracking-wider">
                                TICKET BOOKING
                            </span>
                        </div>

                    </Link>

                    {/* Navigation Links (text hidden on small screens) */}
                    <div className="flex items-center gap-1 sm:gap-2">

                        <NavLink to="/" end className={linkStyle}>
                            <Train className="w-4 h-4" />
                            <span className="hidden sm:inline">Trains</span>
                        </NavLink>

                        {log && (
                            <>
                                <NavLink to="/mybookings" className={linkStyle}>
                                    <Ticket className="w-4 h-4" />
                                    <span className="hidden sm:inline">My Bookings</span>
                                </NavLink>

                                <NavLink to="/profile" className={linkStyle}>
                                    <CircleUserRound className="w-4 h-4" />
                                    <span className="hidden sm:inline">Profile</span>
                                </NavLink>
                            </>
                        )}

                    </div>

                    {/* Login / Logout */}
                    <div>

                        {log ? (
                            <button
                                onClick={handleLogout}
                                className="flex items-center gap-2 bg-red-600 hover:bg-red-700 text-white text-sm font-semibold px-3 sm:px-4 py-2 rounded-lg transition-colors shadow-sm cursor-pointer"
                            >
                                <LogOut className="w-4 h-4" />
                                <span className="hidden sm:inline">Logout</span>
                            </button>
                        ) : (
                            <Link
                                to="/login"
                                className="flex items-center gap-2 bg-blue-600 hover:bg-blue-700 text-white text-sm font-semibold px-3 sm:px-4 py-2 rounded-lg transition-colors shadow-sm"
                            >
                                <User className="w-4 h-4" />
                                <span>Login / Sign Up</span>
                            </Link>
                        )}

                    </div>

                </div>

            </div>

        </nav>
    );
};

export default Nav;