import React from "react";

const BOOKsummary = ({ passengers, contact, bookingData }) => {

    const totalFare = Number(bookingData.fare || 0) * passengers.length;

    return (
        <div className="w-full max-w-2xl mx-auto my-6 px-4">

            <div className="border border-gray-200 rounded-xl shadow-md w-full overflow-hidden">

                <div className="bg-blue-900 text-white px-6 py-5">

                    <div className="flex justify-between items-center">

                        <div>

                            <p className="text-sm text-blue-200">
                                RailBook
                            </p>

                            <h2 className="text-2xl font-bold mt-0.5">
                                Booking Summary
                            </h2>

                        </div>

                        <div className="flex items-center gap-2 bg-green-50 text-green-700 px-3 py-1.5 rounded-full">

                            <span className="w-2 h-2 rounded-full bg-green-500"></span>

                            <span className="text-sm font-semibold">
                                Ready to Book
                            </span>

                        </div>

                    </div>

                </div>

                <div className="px-6 pt-6 pb-2">

                    <h3 className="text-base font-semibold text-gray-900">
                        Passenger Details
                    </h3>

                    <p className="text-sm text-gray-500 mt-0.5">
                        Please check the details before you confirm
                    </p>

                </div>

                {passengers.map((data, index) => (

                    <div
                        key={index}
                        className="mx-6 my-4 p-4 bg-gray-100 border border-gray-200 rounded-lg"
                    >

                        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">

                            <div>

                                <p className="text-xs text-gray-500">
                                    Traveller
                                </p>

                                <p className="font-semibold text-gray-900 text-sm mt-1">
                                    {data?.name || "Not added"}
                                </p>

                            </div>

                            <div className="ml-4">

                                <p className="text-xs text-gray-500">
                                    Age
                                </p>

                                <p className="font-semibold text-gray-900 mt-1">
                                    {data?.age || "-"}
                                </p>

                            </div>

                            <div>

                                <p className="text-xs text-gray-500">
                                    Gender
                                </p>

                                <p className="font-semibold text-gray-900 mt-1 capitalize">
                                    {data?.gender || "-"}
                                </p>

                            </div>

                            <div>

                                <p className="text-xs text-gray-500">
                                    Class
                                </p>

                                <span className="inline-block mt-1 bg-blue-50 border border-blue-200 text-blue-700 px-2.5 py-0.5 rounded-md font-semibold text-sm">
                                    {bookingData?.travelClass || "Not selected"}
                                </span>

                            </div>

                        </div>

                    </div>

                ))}

                <div className="px-6 py-5 border-t border-dashed border-gray-300">

                    <h3 className="text-base font-semibold text-gray-900 mb-4">
                        Contact Details
                    </h3>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">

                        <div className="bg-gray-50 border border-gray-200 rounded-lg p-4">

                            <p className="text-xs text-gray-500">
                                Phone
                            </p>

                            <p className="font-semibold text-gray-900 mt-1">
                                {contact?.phone || "-"}
                            </p>

                        </div>

                        <div className="bg-gray-50 border border-gray-200 rounded-lg p-4">

                            <p className="text-xs text-gray-500">
                                Email
                            </p>

                            <p className="font-semibold text-gray-900 mt-1 break-all">
                                {contact?.email || "-"}
                            </p>

                        </div>

                    </div>

                </div>

                <div className="px-6 py-5 bg-blue-50 border-t border-blue-100">

                    <div className="flex justify-between items-center">

                        <div>

                            <p className="text-sm font-semibold text-gray-800">
                                Total Fare
                            </p>

                            <p className="text-xs text-gray-500 mt-1">
                                Total passengers: {passengers.length}
                            </p>

                        </div>

                        <p className="text-3xl font-bold text-gray-900">
                            ₹{totalFare}
                        </p>

                    </div>

                </div>

            </div>

        </div>
    );
};

export default BOOKsummary;