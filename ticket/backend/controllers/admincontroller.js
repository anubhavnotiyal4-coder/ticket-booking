const User = require("../models/usermodel.js")
const Booking=require("../models/bookingmodel.js")

const getAllUsers = async (req, res) => {
    try {
        const users = await User.find().select("-password").sort({ createdAt: -1 });

        return res.status(200).json({
            message: "Users fetched successfully",
            totalUsers: users.length,
            users
        });

    } catch (error) {
        console.log(error);
        return res.status(500).json({
            message: "Internal server error"
        });
    }
};
const deleteUser = async (req, res) => {
    try {
        const { id } = req.params;

        const user = await User.findById(id);

        if (!user) {
            return res.status(404).json({
                message: "User not found"
            });
        }
        await Booking.deleteMany({ user: user._id });

        await User.findByIdAndDelete(id);

        return res.status(200).json({
            message: "User and their bookings deleted successfully"
        });

    } catch (error) {
        console.log(error);
        return res.status(500).json({
            message: "Internal server error"
        });
    }
};
const getAllBookings = async (req, res) => {
    try {
        const bookings = await Booking.find()
            .populate("user", "name email")
            .sort({ createdAt: -1 });

        return res.status(200).json({
            message: "All bookings fetched successfully",
            totalBookings: bookings.length,
            bookings
        });

    } catch (error) {
        console.log(error);
        return res.status(500).json({
            message: "Internal server error"
        });
    }
};

const adminDashboard = async (req, res) => {
    try {
        const [
            totalUsers,
            totalBookings,
            confirmedBookings,
            cancelledBookings,
            revenue
        ] = await Promise.all([
            User.countDocuments(),
            Booking.countDocuments(),
            Booking.countDocuments({ status: "CONFIRMED" }),
            Booking.countDocuments({ status: "CANCELLED" }),
            Booking.aggregate([
                { $match: { status: "CONFIRMED" } },
                {
                    $group: {
                        _id: null,
                        totalRevenue: { $sum: "$totalFare" }
                    }
                }
            ])
        ]);

        return res.status(200).json({
            message: "Dashboard data fetched successfully",
            dashboard: {
                totalUsers,
                totalBookings,
                confirmedBookings,
                cancelledBookings,
                totalRevenue: revenue[0]?.totalRevenue || 0
            }
        });

    } catch (error) {
        console.log(error);
        return res.status(500).json({
            message: "Internal server error"
        });
    }
};


module.exports = {
    getAllUsers,
    deleteUser,
    getAllBookings,
    adminDashboard
};
