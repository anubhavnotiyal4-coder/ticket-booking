import { BrowserRouter, Routes, Route } from 'react-router-dom';
import AdminBookings from './Adminbookings';
import AdminUsers from './Adminuser'
import AdminTrains from './Admin'
import Admindashboard from './Admindashbord';


function App() {
    return (
        <BrowserRouter>
            <Routes>
                <Route path="/admin/dashboard" element={<Admindashboard/>} />
                <Route path="/admin/users" element={<AdminUsers />} />
                <Route path="/admin/bookings" element={<AdminBookings />} />
                <Route path="/admin/trains" element={<AdminTrains />} />
            </Routes>
        </BrowserRouter>
    );
}

export default App;