import React, { useState, createContext } from 'react';
import Nav from './Components/Nav';
import Home from './Components/Home';
import Hotel from './Components/Hotel';
import Booking from './Components/Booking';
import Login, { cont } from './Components/Login';
import Confirmbooking from './Components/Confirmbooking';
import Register from './Components/Register';
import Mybookings from './Components/Mybookings';
import Profile from './Components/Profile';
import AdminTrains from './Components/adminpanel/Admin';
import AdminUsers from './Components/adminpanel/Adminuser';
import AdminBookings from './Components/adminpanel/Adminbookings';
import Adminnav from './Components/adminpanel/Adminnav';
import Admindashboard from './Components/adminpanel/Admindashbord';

import {
    BrowserRouter,
    Routes,
    Route,
    Navigate
} from "react-router-dom";

import { Toaster } from "react-hot-toast";

const themedata = createContext();

const App = () => {

    const [log, setlog] = useState(
        () => Boolean(localStorage.getItem("token"))
    );

    const [isAdmin, setIsAdmin] = useState(
        () => Boolean(localStorage.getItem("adminToken"))
    );

    function logi(value) {
        setlog(value);
    }

    return (
        <BrowserRouter>

            <Toaster
                position="top-right"
                containerStyle={{ top: 90 }}
            />

            {isAdmin ? (

                <>
                    <Adminnav setIsAdmin={setIsAdmin} />

                    <Routes>

                        <Route
                            path="/admin/dashboard"
                            element={<Admindashboard />}
                        />

                        <Route
                            path="/admin/users"
                            element={<AdminUsers />}
                        />

                        <Route
                            path="/admin/trains"
                            element={<AdminTrains />}
                        />

                        <Route
                            path="/admin/bookings"
                            element={<AdminBookings />}
                        />

                        <Route
                            path="*"
                            element={
                                <Navigate
                                    to="/admin/dashboard"
                                    replace
                                />
                            }
                        />

                    </Routes>
                </>

            ) : (

                <>
                    <Nav log={log} setlog={setlog} />

                    <cont.Provider value={{ log, setlog }}>

                        <Routes>

                            <Route
                                path="/"
                                element={<Home />}
                            />

                            <Route
                                path="/Register"
                                element={<Register />}
                            />

                            <Route
                                path="/login"
                                element={
                                    <Login
                                        funcc={logi}
                                        setIsAdmin={setIsAdmin}
                                    />
                                }
                            />

                            <Route
                                path="/:id"
                                element={
                                    log
                                        ? <Booking />
                                        : (
                                            <Navigate
                                                to="/login"
                                                state={{
                                                    from: window.location.pathname
                                                }}
                                            />
                                        )
                                }
                            />

                            <Route
                                path="/confirmbooking"
                                element={<Confirmbooking />}
                            />

                            <Route
                                path="/hotel"
                                element={<Hotel />}
                            />

                            <Route
                                path="/mybookings"
                                element={<Mybookings />}
                            />

                            <Route
                                path="/profile"
                                element={<Profile />}
                            />

                            <Route
                                path="*"
                                element={<Navigate to="/" replace />}
                            />

                        </Routes>

                    </cont.Provider>
                </>
            )}

        </BrowserRouter>
    );
};

export { themedata };

export default App;