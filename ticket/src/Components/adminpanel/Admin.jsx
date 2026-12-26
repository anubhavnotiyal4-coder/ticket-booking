import React, { useState, useEffect } from 'react';
import axios from 'axios';

const AdminTrains = () => {

    const [trains, setTrains] = useState([]);
    const [loading, setLoading] = useState(false);
    const [editingId, setEditingId] = useState(null);
    const [search, setSearch] = useState('');

    const initialForm = {
        trainNumber: '',
        trainName: '',
        from: '',
        to: '',
        departure: '',
        arrival: '',
        duration: '',
        runsOn: [],
        classes: [],
        fare: {},
        totalSeats: {}
    };

    const [formData, setFormData] = useState(initialForm);

    const token = localStorage.getItem('adminToken');

    const config = {
        headers: {
            Authorization: `Bearer ${token}`
        }
    };


    const fetchTrains = async () => {
        try {
            setLoading(true);

            const { data } = await axios.get(
                `${import.meta.env.VITE_API_URL}/train/all`
            );

            setTrains(Array.isArray(data) ? data : data.trains || []);

        } catch (error) {
            console.log(error);
            alert('Failed to fetch trains');
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchTrains();
    }, []);

    const handleChange = (e) => {
        const { name, value } = e.target;

        setFormData(prev => ({
            ...prev,
            [name]: value
        }));
    };


    const handleSubmit = async (e) => {
        e.preventDefault();

        try {
            if (editingId) {

                await axios.put(
                    `${import.meta.env.VITE_API_URL}/train/${editingId}`,
                    formData,
                    config
                );

                alert('Train updated successfully');

            } else {

                await axios.post(
                    `${import.meta.env.VITE_API_URL}/train/`,
                    formData,
                    config
                );

                alert('Train added successfully');
            }

            setFormData(initialForm);
            setEditingId(null);
            fetchTrains();

        } catch (error) {
            console.log(error)
            alert(error.response?.data?.message || 'Operation failed');
        }
    };

 
    const handleEdit = (train) => {
        setEditingId(train._id);

        setFormData({
            ...initialForm,
            ...train
        });

        window.scrollTo({
            top: 0,
            behavior: 'smooth'
        });
    };

  
    const handleDelete = async (id) => {

        const confirmDelete = window.confirm(
            'Are you sure you want to delete this train?'
        );

        if (!confirmDelete) return;

        try {
            await axios.delete(
                `${import.meta.env.VITE_API_URL}/train/${id}`,
                config
            );

            alert('Train deleted successfully');

            fetchTrains();

        } catch (error) {
            alert(error.response?.data?.message || 'Delete failed');
        }
    };

    const filteredTrains = trains.filter(train =>
        train.trainName?.toLowerCase().includes(search.toLowerCase()) ||
        String(train.trainNumber).includes(search)
    );
    return (
        <div className="min-h-screen bg-slate-100 p-6">

            <div className="max-w-7xl mx-auto">

                <h1 className="text-3xl font-bold text-slate-800 mb-2">
                    Train Management
                </h1>

                <p className="text-gray-500 mb-8">
                    Add, update and manage railway trains.
                </p>

                {/* FORM */}

                <div className="bg-white p-6 rounded-xl shadow-sm mb-8">

                    <h2 className="text-xl font-semibold mb-6">
                        {editingId ? 'Update Train' : 'Add New Train'}
                    </h2>

                    <form onSubmit={handleSubmit}>

                        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">

                            {[
                                ['trainNumber', 'Train Number'],
                                ['trainName', 'Train Name'],
                                ['from', 'From'],
                                ['to', 'To'],
                                ['departure', 'Departure Time'],
                                ['arrival', 'Arrival Time'],
                                ['duration', 'Duration']
                            ].map(([name, label]) => (

                                <div key={name}>
                                    <label className="block text-sm font-medium mb-2">
                                        {label}
                                    </label>

                                    <input
                                        type="text"
                                        name={name}
                                        value={formData[name]}
                                        onChange={handleChange}
                                        required
                                        className="w-full border border-gray-300 rounded-lg px-4 py-3 outline-none focus:ring-2 focus:ring-blue-500"
                                    />
                                </div>

                            ))}

                        </div>

                        <div className="flex gap-3 mt-6">

                            <button
                                type="submit"
                                className="bg-blue-600 hover:bg-blue-700 text-white px-6 py-3 rounded-lg font-medium"
                            >
                                {editingId ? 'Update Train' : 'Add Train'}
                            </button>

                            {editingId && (

                                <button
                                    type="button"
                                    onClick={() => {
                                        setEditingId(null);
                                        setFormData(initialForm);
                                    }}
                                    className="bg-gray-200 px-6 py-3 rounded-lg"
                                >
                                    Cancel
                                </button>

                            )}

                        </div>

                    </form>

                </div>

                <div className="bg-white p-6 rounded-xl shadow-sm">

                    <div className="flex flex-col md:flex-row justify-between gap-4 mb-6">

                        <h2 className="text-xl font-semibold">
                            All Trains ({filteredTrains.length})
                        </h2>

                        <input
                            type="text"
                            placeholder="Search by train name or number..."
                            value={search}
                            onChange={(e) => setSearch(e.target.value)}
                            className="border border-gray-300 rounded-lg px-4 py-2 w-full md:w-80 outline-none focus:ring-2 focus:ring-blue-500"
                        />

                    </div>

                    {loading ? (

                        <p className="text-center py-8">
                            Loading trains...
                        </p>

                    ) : filteredTrains.length === 0 ? (

                        <p className="text-center py-8 text-gray-500">
                            No trains found.
                        </p>

                    ) : (

                        <div className="overflow-x-auto">

                            <table className="w-full text-left">

                                <thead className="bg-slate-100">

                                    <tr>
                                        <th className="p-4">Train No.</th>
                                        <th className="p-4">Train Name</th>
                                        <th className="p-4">From</th>
                                        <th className="p-4">To</th>
                                        <th className="p-4">Departure</th>
                                        <th className="p-4">Arrival</th>
                                        <th className="p-4">Actions</th>
                                    </tr>

                                </thead>

                                <tbody>

                                    {filteredTrains.map(train => (

                                        <tr key={train._id} className="border-b hover:bg-slate-50">

                                            <td className="p-4 font-medium">
                                                {train.trainNumber}
                                            </td>

                                            <td className="p-4">
                                                {train.trainName}
                                            </td>

                                            <td className="p-4">
                                                {train.from}
                                            </td>

                                            <td className="p-4">
                                                {train.to}
                                            </td>

                                            <td className="p-4">
                                                {train.departure}
                                            </td>

                                            <td className="p-4">
                                                {train.arrival}
                                            </td>

                                            <td className="p-4">

                                                <div className="flex gap-2">

                                                    <button
                                                        onClick={() => handleEdit(train)}
                                                        className="bg-blue-100 text-blue-700 px-3 py-2 rounded-lg"
                                                    >
                                                        Edit
                                                    </button>

                                                    <button
                                                        onClick={() => handleDelete(train._id)}
                                                        className="bg-red-100 text-red-700 px-3 py-2 rounded-lg"
                                                    >
                                                        Delete
                                                    </button>

                                                </div>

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

export default AdminTrains;