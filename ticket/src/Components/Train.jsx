import React from 'react';
import { useNavigate } from "react-router-dom";

const Trains = React.memo(({ trains ,datee }) => {

    const navigate = useNavigate();
    return (
        <div>
            {trains.length > 0 ? (
                <div className="max-w-3xl mx-auto p-4 space-y-4">

                    {trains.map((data) => (

                        <div
                            key={data._id}
                            className="bg-white border border-gray-200 rounded-xl shadow-sm hover:shadow-md transition overflow-hidden"
                        >
                            <div className="flex items-center justify-between px-5 py-3 bg-blue-900 text-white">
                            
                                <span className="text-lg font-bold">
                                    {data.trainName}
                                </span>

                                <span className="text-xs bg-blue-800 text-blue-100 px-2.5 py-1 rounded-md font-mono">
                                    #{data.trainNumber}
                                </span>

                            </div>

                            <div className="p-5">

                                {/* Departure and Arrival */}
                                <div className="flex justify-between items-center mb-5">

                                    <div>
                                        <div className="text-2xl font-bold text-gray-900">
                                            {data.departure}
                                        </div>

                                        <div className="text-sm text-gray-500 mt-0.5">
                                            {data.from}
                                        </div>
                                    </div>

                                    <div className="flex flex-col items-center w-28 sm:w-40">

                                        <span className="text-xs font-medium text-gray-500 mb-1.5">
                                            {data.duration}
                                        </span>

                                        <div className="flex items-center w-full">
                                            <span className="w-2 h-2 rounded-full bg-blue-900"></span>
                                            <div className="flex-1 h-px bg-gray-300"></div>
                                            <span className="w-2 h-2 rounded-full bg-blue-900"></span>
                                        </div>

                                    </div>

                                    <div className="text-right">

                                        <div className="text-2xl font-bold text-gray-900">
                                            {data.arrival}
                                        </div>

                                        <div className="text-sm text-gray-500 mt-0.5">
                                            {data.to}
                                        </div>

                                    </div>

                                </div>

                                {/* Classes, Fare and Seats */}
                                <div className="space-y-3 mb-5">

                                    <h3 className="text-sm font-bold text-gray-700">
                                        Available Classes
                                    </h3>

                                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">

                                        {data.classes?.map((cls) => (

                                            <div
                                                key={cls}
                                                className="border border-blue-200 bg-blue-50 rounded-lg p-3 flex justify-between items-center"
                                            >

                                                <div>
                                                    <p className="font-bold text-blue-900">
                                                        {cls}
                                                    </p>

                                                    <p className="text-xs text-gray-600 mt-1">
                                                        Total seats: {data.totalSeats?.[cls] ?? "N/A"}
                                                    </p>
                                                </div>

                                                <div className="text-right">
                                                    <p className="text-lg font-bold text-gray-900">
                                                        ₹{data.fare?.[cls] ?? "N/A"}
                                                    </p>

                                                    <p className="text-xs text-gray-500">
                                                        Per passenger
                                                    </p>
                                                </div>

                                            </div>

                                        ))}

                                    </div>

                                </div>
                                <div className="flex justify-end items-center border-t border-dashed border-gray-300 pt-4">

                                    <button
                                        onClick={() => {
                                            navigate(`/${data._id}`, {
                                                state: {
                                                    train: data,
                                                    journeyDate: datee
                                                }
                                            });
                                        }}
                                        className="bg-orange-500 hover:bg-orange-600 active:bg-orange-700 text-white font-semibold px-6 py-2.5 rounded-lg text-sm transition shadow-sm"
                                    >
                                        Book Now
                                    </button>

                                </div>

                            </div>

                        </div>

                    ))}

                </div>

            ) : (

                <div className="max-w-md mx-auto mt-10 bg-white border border-gray-200 rounded-xl shadow-sm flex flex-col items-center justify-center py-14 px-6 text-center">

                    <div className="text-7xl mb-4">
                        🚆
                    </div>

                    <h1 className="text-2xl font-bold text-gray-800">
                        No Trains Found
                    </h1>

                    <p className="text-gray-500 mt-2 max-w-sm">
                        We couldn't find any trains for your selected route.
                        Try changing your stations or travel date.
                    </p>

                    <div className="mt-6 px-5 py-2 rounded-full bg-blue-50 text-blue-700 text-sm font-medium">
                        Try another search
                    </div>

                </div>

            )}

        </div>
    );
});

export default Trains;