const Order = require("../AllModels/order");

// ✅ Save a new order
const createOrder = async (req, res) => {
  try {
    const { itemName, price, description, quantity } = req.body;

    const newOrder = new Order({
      itemName,
      price,
      description,
      quantity,
    });

    const savedOrder = await newOrder.save();
    res.status(201).json({ success: true, order: savedOrder });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

// ✅ Get all orders
const getOrders = async (req, res) => {
  try {
    const orders = await Order.find();
    res.status(200).json({ success: true, orders });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

module.exports = { createOrder, getOrders };
