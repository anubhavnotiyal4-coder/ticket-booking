import React, { useState } from "react";
import { useNavigate } from "react-router-dom";

const Passengerdetails = ({
    d,
    passengers,
    setPassengers,
    contact,
    setContact
}) => {

    const navigate = useNavigate();

    const [error, setError] = useState("");

    const maxPassengers = 6;

    function addPassenger() {
        if (passengers.length >= maxPassengers) return;

        setPassengers([
            ...passengers,
            { name: "", age: "", gender: "" }
        ]);

        setError("");
    }

    function removePassenger(index) {
        setPassengers(
            passengers.filter((p, i) => i !== index)
        );

        setError("");
    }

    function updatePassenger(index, field, value) {
        const newList = [...passengers];

        newList[index] = {
            ...newList[index],
            [field]: value
        };

        setPassengers(newList);
        setError("");
    }

    function confirmPassengers() {


        if (!d || !d.trainId || !d.journey || !d.clas) {
            setError("Train, journey date or class information is missing.");
            return;
        }

        if (!/^\d{10}$/.test(contact.phone)) {
            setError("Enter a valid 10 digit phone number.");
            return;
        }


        const email = contact.email.trim();

        if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
            setError("Enter a valid email address.");
            return;
        }

        if (passengers.length === 0) {
            setError("Add at least one passenger.");
            return;
        }

        if (passengers.length > maxPassengers) {
            setError("Maximum 6 passengers are allowed.");
            return;
        }

        for (let i = 0; i < passengers.length; i++) {

            const p = passengers[i];

            if (!p.name.trim()) {
                setError(`Enter name of Passenger ${i + 1}.`);
                return;
            }

            if (!/^[a-zA-Z\s.'-]+$/.test(p.name.trim())) {
                setError(`Enter a valid name for Passenger ${i + 1}.`);
                return;
            }

            if (
                p.age === "" ||
                !Number.isInteger(Number(p.age)) ||
                Number(p.age) < 1 ||
                Number(p.age) > 120
            ) {
                setError(`Enter a valid age for Passenger ${i + 1}.`);
                return;
            }

            if (!["male", "female", "other"].includes(p.gender)) {
                setError(`Select gender for Passenger ${i + 1}.`);
                return;
            }
        }


        const token = localStorage.getItem("token");

        if (!token) {
            setError("Please login before booking.");
            navigate("/login");
            return;
        }

        const bookingData = {
            trainId: d.trainId,
            from: d.from,
            to: d.to,
            journeyDate: d.journey,
            travelClass: d.clas,

            passengers: passengers.map((p) => ({
                name: p.name.trim(),
                age: Number(p.age),
                gender: p.gender
            })),

            contact: {
                phone: contact.phone,
                email: email
            }
        };

        navigate("/confirmbooking", {
            state: {
                bookingData,
                train: d
            }
        });
    }

    return (
        <div className="w-full max-w-2xl mx-auto my-6 px-4">

            <div className="bg-white border border-gray-200 rounded-xl shadow-md overflow-hidden">

                <div className="bg-blue-900 text-white px-6 py-5">
                    <p className="text-sm text-blue-200">RailBook</p>

                    <h2 className="text-xl font-bold mt-0.5">
                        Passenger Details
                    </h2>
                </div>

                <div className="p-6 flex flex-col gap-6">

                    {/* Contact details */}

                    <div>

                        <h3 className="text-base font-semibold text-gray-900 mb-3">
                            Contact details
                        </h3>

                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">

                            <div>

                                <label className="block text-sm font-medium text-gray-700 mb-1">
                                    Phone number
                                </label>

                                <input
                                    value={contact.phone}
                                    onChange={(e) =>
                                        setContact({
                                            ...contact,
                                            phone: e.target.value.replace(/\D/g, "").slice(0, 10)
                                        })
                                    }
                                    maxLength={10}
                                    className="w-full border border-gray-300 rounded-lg px-3 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-blue-600"
                                    type="tel"
                                    placeholder="10 digit number"
                                />

                            </div>

                            <div>

                                <label className="block text-sm font-medium text-gray-700 mb-1">
                                    Email
                                </label>

                                <input
                                    value={contact.email}
                                    onChange={(e) =>
                                        setContact({
                                            ...contact,
                                            email: e.target.value
                                        })
                                    }
                                    className="w-full border border-gray-300 rounded-lg px-3 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-blue-600"
                                    type="email"
                                    placeholder="email"
                                />

                            </div>

                        </div>

                    </div>

                    {/* Passenger details */}

                    <div>

                        <div className="flex justify-between mb-3">

                            <h3 className="text-base font-semibold text-gray-900">
                                Passengers
                            </h3>

                            <span className="text-sm text-gray-500">
                                {passengers.length} of {maxPassengers}
                            </span>

                        </div>

                        <div className="flex flex-col gap-4">

                            {passengers.map((p, index) => (

                                <div
                                    key={index}
                                    className="border border-gray-200 bg-gray-50 rounded-lg p-4"
                                >

                                    <div className="flex justify-between mb-3">

                                        <p className="font-semibold text-blue-900">
                                            Passenger {index + 1}
                                        </p>

                                        {passengers.length > 1 && (

                                            <button
                                                type="button"
                                                onClick={() => removePassenger(index)}
                                                className="text-sm text-red-600 hover:underline"
                                            >
                                                Remove
                                            </button>

                                        )}

                                    </div>

                                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">

                                        <div>

                                            <label className="block text-sm font-medium text-gray-700 mb-1">
                                                Full name
                                            </label>

                                            <input
                                                value={p.name}
                                                onChange={(e) =>
                                                    updatePassenger(index, "name", e.target.value)
                                                }
                                                className="w-full border border-gray-300 rounded-lg px-3 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-blue-600"
                                                type="text"
                                                placeholder="Name"
                                            />

                                        </div>

                                        <div>

                                            <label className="block text-sm font-medium text-gray-700 mb-1">
                                                Age
                                            </label>

                                            <input
                                                value={p.age}
                                                onChange={(e) =>
                                                    updatePassenger(index, "age", e.target.value)
                                                }
                                                className="w-full border border-gray-300 rounded-lg px-3 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-blue-600"
                                                type="number"
                                                min="1"
                                                max="120"
                                                step="1"
                                                placeholder="Age"
                                            />

                                        </div>

                                        <div>

                                            <label className="block text-sm font-medium text-gray-700 mb-1">
                                                Gender
                                            </label>

                                            <select
                                                value={p.gender}
                                                onChange={(e) =>
                                                    updatePassenger(index, "gender", e.target.value)
                                                }
                                                className="w-full border border-gray-300 rounded-lg px-3 py-2.5 text-sm bg-white focus:outline-none focus:ring-2 focus:ring-blue-600"
                                            >

                                                <option value="">Select</option>
                                                <option value="male">Male</option>
                                                <option value="female">Female</option>
                                                <option value="other">Other</option>

                                            </select>

                                        </div>

                                    </div>

                                </div>

                            ))}

                        </div>

                        {passengers.length < maxPassengers && (

                            <button
                                type="button"
                                onClick={addPassenger}
                                className="mt-4 w-full border-2 border-dashed border-blue-300 text-blue-700 font-semibold py-2.5 rounded-lg hover:bg-blue-50"
                            >
                                + Add another passenger
                            </button>

                        )}

                    </div>

                    {error && (

                        <p className="text-sm text-red-600 bg-red-50 border border-red-200 rounded-lg px-3 py-2">
                            {error}
                        </p>

                    )}

                    <button
                        type="button"
                        onClick={confirmPassengers}
                        className="w-full bg-orange-500 hover:bg-orange-600 text-white font-bold py-3 rounded-lg transition"
                    >
                        Confirm Booking
                    </button>

                </div>

            </div>

        </div>
    );
};

export default Passengerdetails;