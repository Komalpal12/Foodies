const express = require("express");
const { createOrder, getOrders } = require("../AllController/orderController");

const router = express.Router();

router.post("/create/orders", createOrder);
router.get("/orders", getOrders);

module.exports = router;
