const express = require("express");
const router = express.Router();

const {
    verifyPayment,
    createOrder
} = require("../controllers/paymentcontroller");

const auth = require("../middleware/authmiddleware");

router.post("/create-order", auth, createOrder);
router.post("/verify-payment", auth, verifyPayment);

module.exports = router;