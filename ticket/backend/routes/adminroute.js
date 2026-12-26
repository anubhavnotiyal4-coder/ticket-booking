const express = require('express');
const router = express.Router();
const authadminmiddleware = require("../middleware/authadminmiddleware"); 
const {  adminDashboard, getAllBookings, getAllUsers, deleteUser } = require("../controllers/admincontroller");
const {getTrainById, getTrains, deleteTrain, updateTrain, addTrain}=require("../controllers/traincontroller")
router.get('/dashboard', authadminmiddleware,  adminDashboard);
router.get('/bookings', authadminmiddleware, getAllBookings);
router.get('/users', authadminmiddleware, getAllUsers);
router.delete('/users/:id', authadminmiddleware, deleteUser);

router.post("/add", addTrain);
router.get("/all", getTrains);
router.get("/:id", getTrainById);
router.put("/:id", updateTrain);
router.delete("/:id", deleteTrain);
module.exports = router;