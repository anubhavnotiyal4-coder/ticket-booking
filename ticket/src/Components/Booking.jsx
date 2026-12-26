import { useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import Passengerdetails from "./Passengerdetails";
import BOOKsummary from "./BOOKsummary";

const Booking = () => {
    const [clas, setclas] = useState("");
    const [faree, setfare] = useState("");
    const [show, hide] = useState(false);
    const [seat, setseat] = useState("");

    const [passengers, setPassengers] = useState([
        { name: "", age: "", gender: "" }
    ]);

    const [contact, setContact] = useState({
        phone: "",
        email: ""
    });

    const location = useLocation();
    const navigate = useNavigate();

    const train = location.state?.train;
    const journeyDate = location.state?.journeyDate;

    if (!train) {
        return (
            <div className="min-h-screen flex flex-col justify-center items-center bg-slate-100 gap-4">
                <h2 className="text-xl font-bold text-slate-800">
                    Train details not found.
                </h2>

                <button
                    onClick={() => navigate("/")}
                    className="bg-blue-600 text-white px-6 py-3 rounded-xl font-semibold"
                >
                    Go Back to Home
                </button>
            </div>
        );
    }

    const bookingData = {
        trainId: train._id,
        from: train.from,
        to: train.to,
        journey: journeyDate,
        travelClass: clas,
        fare: faree,
        trainName: train.trainName,
        trainNumber: train.trainNumber,
        departure: train.departure,
        arrival: train.arrival
    };

    return (
        <div className="min-h-screen bg-slate-100 py-17 px-4 sm:px-8 flex justify-center items-start">

            <div className="w-full max-w-6xl flex flex-col lg:flex-row items-start justify-center gap-8">

                {show && (
                    <div className="w-full lg:w-80 xl:w-96 shrink-0 order-2 lg:order-1">

                        <BOOKsummary
                            passengers={passengers}
                            contact={contact}
                            bookingData={bookingData}
                        />

                    </div>
                )}

                <div className="w-full max-w-2xl bg-white shadow-xl shadow-slate-200/80 rounded-2xl border border-slate-200 p-6 sm:p-8 space-y-6 order-1 lg:order-2">

                    <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 border-b border-slate-100 pb-5">

                        <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-900 tracking-tight">
                            {train.trainName}
                        </h1>

                        <p className="text-xs font-semibold text-slate-500 uppercase tracking-wider flex items-center">
                            Train Number:

                            <span className="font-mono font-bold text-blue-700 bg-blue-50 border border-blue-200 px-2.5 py-1 rounded-md text-xs ml-2">
                                {train.trainNumber}
                            </span>
                        </p>

                    </div>

                    <div className="bg-slate-50 border border-slate-200 rounded-2xl p-5 sm:p-6 space-y-3">

                        <div className="flex items-center justify-between text-xs sm:text-sm font-bold text-slate-500 uppercase tracking-wider">
                            <p>{train.from}</p>
                            <p>→</p>
                            <p>{train.to}</p>
                        </div>

                        <div className="flex items-center justify-between text-2xl sm:text-3xl font-black text-slate-900">
                            <p>{train.departure}</p>
                            <p>→</p>
                            <p>{train.arrival}</p>
                        </div>

                        <p className="mx-auto block w-fit text-xs font-semibold text-slate-600 bg-white border border-slate-200 px-3.5 py-1 rounded-full shadow-sm">
                            Duration: {train.duration}
                        </p>

                    </div>

                    <div className="flex items-center justify-between p-4 sm:p-5 bg-gradient-to-r from-emerald-50 to-teal-50 border border-emerald-200 rounded-xl">

                        <p className="text-xs sm:text-sm font-semibold text-slate-600 uppercase tracking-wider">
                            Fare:

                            <span className="text-2xl font-extrabold text-emerald-800 ml-2">
                                ₹{faree || "--"}
                            </span>
                        </p>

                        <p className="text-xs sm:text-sm font-bold text-emerald-700 bg-white border border-emerald-200 px-3.5 py-1.5 rounded-full shadow-sm">
                            Total Seats: {seat || "--"}
                        </p>

                    </div>

                    <h2 className="block text-sm font-bold text-slate-700 uppercase tracking-wider bg-slate-50/70 border border-slate-200 rounded-xl p-5">

                        Select classes

                        <div className="flex flex-wrap gap-2.5 mt-3">

                            {train.classes?.map((i) => (
                                <p
                                    key={i}
                                    onClick={() => {
                                        setclas(i);
                                        setfare(train.fare?.[i]);
                                        setseat(train.totalSeats?.[i]);
                                        hide(true);
                                    }}
                                    className={`px-5 py-2.5 rounded-xl border-2 text-sm font-bold cursor-pointer transition-all duration-200 shadow-sm active:scale-95
                                        ${clas === i
                                            ? "border-blue-600 bg-blue-600 text-white shadow-md"
                                            : "border-slate-200 bg-white text-slate-700 hover:border-blue-300 hover:bg-blue-50/50"
                                        }`}
                                >
                                    {i}
                                </p>
                            ))}

                        </div>

                    </h2>

                    {show && (
                        <div>

                            <h2 className="block text-left text-base font-bold text-slate-800 bg-white border border-slate-200 rounded-xl p-5 sm:p-6 shadow-sm space-y-4">

                                Passenger Details

                                <Passengerdetails
                                    d={{
                                        ...bookingData,
                                        clas,
                                        fare: faree
                                    }}
                                    passengers={passengers}
                                    setPassengers={setPassengers}
                                    contact={contact}
                                    setContact={setContact}
                                />

                            </h2>

                        </div>
                    )}

                </div>

            </div>
        </div>
    );
};

export default Booking;