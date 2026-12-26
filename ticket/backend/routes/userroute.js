const express = require("express");
const router = express.Router();

const authMiddleware = require("../middleware/authmiddleware");
const {bookTicket,getMyBookings,cancelBooking}=require("../controllers/bookingcontroller")
const {
    login,
    createuser,
    getUserProfile,
    
} = require("../controllers/usercontrollers");

router.post("/register", createuser);
router.post("/login", login);
router.get("/profile", authMiddleware, getUserProfile);
router.post("/book-ticket", authMiddleware, bookTicket);
router.get("/my-bookings", authMiddleware, getMyBookings);
router.patch("/cancel-booking/:pnr", authMiddleware, cancelBooking);
module.exports = router;