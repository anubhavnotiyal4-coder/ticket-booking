import React from 'react';
import { NavLink, useNavigate } from 'react-router-dom';
import { Train, LayoutDashboard, Users, Ticket, LogOut } from 'lucide-react';

const AdminNav = ({ setIsAdmin }) => {
    const navigate = useNavigate();

    const handleLogout = () => {
        localStorage.removeItem('adminToken');
        setIsAdmin(false);
        navigate('/login');
    };

    const linkStyle = ({ isActive }) =>
        `flex items-center gap-2 px-4 py-2 rounded-lg transition ${
            isActive
                ? 'bg-blue-600 text-white'
                : 'text-gray-600 hover:bg-gray-100'
        }`;

    return (
        <nav className="bg-white shadow-sm border-b border-gray-200">
            <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">

                <div className="flex items-center gap-2">
                    <Train size={25} className="text-blue-600" />
                    <h1 className="text-xl font-bold text-gray-800">
                        RailBook <span className="text-blue-600">Admin</span>
                    </h1>
                </div>

                <div className="flex items-center gap-3">

                    <NavLink to="/admin/dashboard" className={linkStyle}>
                        <LayoutDashboard size={18} />
                        Dashboard
                    </NavLink>

                    <NavLink to="/admin/users" className={linkStyle}>
                        <Users size={18} />
                        Users
                    </NavLink>

                    <NavLink to="/admin/bookings" className={linkStyle}>
                        <Ticket size={18} />
                        Bookings
                    </NavLink>

                    <NavLink to="/admin/trains" className={linkStyle}>
                        <Train size={18} />
                        Trains
                    </NavLink>

                    <button
                        onClick={handleLogout}
                        className="flex items-center gap-2 px-4 py-2 rounded-lg text-red-600 hover:bg-red-50 transition"
                    >
                        <LogOut size={18} />
                        Logout
                    </button>

                </div>
            </div>
        </nav>
    );
};

export default AdminNav;