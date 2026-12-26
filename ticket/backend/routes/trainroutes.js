const express = require('express');
const router = express.Router();
const adminAuth = require("../middleware/authadminmiddleware");
const { getTrains, getTrainById, addTrain, updateTrain, deleteTrain } = require("../controllers/traincontroller");
router.get('/test', (req, res) => {
    res.send("Train route is working");
});
router.get('/all', getTrains)
router.get('/:id', getTrainById);
router.post('/', adminAuth, addTrain);
router.put('/:id', adminAuth, updateTrain);
router.delete('/:id', adminAuth, deleteTrain);

module.exports = router;