
import React, { useState, useEffect } from 'react';
import axios from 'axios';

const AdminUsers = () => {

    const [users, setUsers] = useState([]);
    const [loading, setLoading] = useState(false);
    const [search, setSearch] = useState('');

    const fetchUsers = async () => {
        try {
            setLoading(true);
            const token = localStorage.getItem('adminToken');

            const  data  = await axios.get(
                `${import.meta.env.VITE_API_URL}/admin/users`,
                {
                    headers: {
                        Authorization: `Bearer ${token}`
                    }
                }
            );

            setUsers(Array.isArray(data) ? data : data.data.users || []);

        } catch (error) {
            console.log(error);
            alert(error.response?.data?.message || 'Failed to fetch users');
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchUsers();
    }, []);

    const filteredUsers = users.filter(user =>
        user.name?.toLowerCase().includes(search.toLowerCase()) ||
        user.email?.toLowerCase().includes(search.toLowerCase())
    );

    return (
        <div className="min-h-screen bg-slate-100 p-6">

            <div className="max-w-7xl mx-auto">

                <div className="mb-8">
                    <h1 className="text-3xl font-bold text-slate-800">
                        Manage Users
                    </h1>

                    <p className="text-gray-500 mt-2">
                        View all registered users on RailBook.
                    </p>
                </div>

                {/* Statistics */}

                <div className="bg-white rounded-xl shadow-sm p-6 mb-8">
                    <p className="text-gray-500 text-sm">
                        Total Registered Users
                    </p>

                    <h2 className="text-3xl font-bold text-blue-600 mt-2">
                        {users.length}
                    </h2>
                </div>

                {/* Users Table */}

                <div className="bg-white rounded-xl shadow-sm p-6">

                    <div className="flex flex-col md:flex-row justify-between gap-4 mb-6">

                        <h2 className="text-xl font-semibold text-slate-800">
                            All Users
                        </h2>

                        <input
                            type="text"
                            placeholder="Search name or email..."
                            value={search}
                            onChange={(e) => setSearch(e.target.value)}
                            className="border border-gray-300 rounded-lg px-4 py-2 outline-none focus:ring-2 focus:ring-blue-500"
                        />

                    </div>

                    {loading ? (

                        <p className="text-center py-10 text-gray-500">
                            Loading users...
                        </p>

                    ) : filteredUsers.length === 0 ? (

                        <p className="text-center py-10 text-gray-500">
                            No users found.
                        </p>

                    ) : (

                        <div className="overflow-x-auto">

                            <table className="w-full text-left">

                                <thead className="bg-slate-100">

                                    <tr>
                                        <th className="p-4">#</th>
                                        <th className="p-4">Name</th>
                                        <th className="p-4">Email</th>
                                        <th className="p-4">User ID</th>
                                    </tr>

                                </thead>

                                <tbody>

                                    {filteredUsers.map((user, index) => (

                                        <tr
                                            key={user._id}
                                            className="border-b hover:bg-slate-50"
                                        >

                                            <td className="p-4">
                                                {index + 1}
                                            </td>

                                            <td className="p-4 font-medium text-slate-800">
                                                {user.name}
                                            </td>

                                            <td className="p-4 text-gray-600">
                                                {user.email}
                                            </td>

                                            <td className="p-4 text-gray-500 text-sm">
                                                {user._id}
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

export default AdminUsers;
