const Order = require("../models/Order");
const Food = require("../models/Food");
const User = require("../models/User");

exports.getStats = async (req, res) => {
  try {

    const orders = await Order.countDocuments();

    const foods = await Food.countDocuments();

    const users = await User.countDocuments();

    const pendingOrders = await Order.countDocuments({
      status: "Pending",
    });

    const preparingOrders = await Order.countDocuments({
      status: "Preparing",
    });

    const readyOrders = await Order.countDocuments({
      status: "Ready",
    });

    const completedOrders = await Order.countDocuments({
      status: "Completed",
    });

    const completed = await Order.find({
      status: "Completed",
    });

    const revenue = completed.reduce(
      (sum, order) => sum + order.foodPrice,
      0
    );

    const recentOrders = await Order.find()
      .sort({ createdAt: -1 })
      .limit(5);

    res.status(200).json({
      orders,
      foods,
      users,
      revenue,
      pendingOrders,
      preparingOrders,
      readyOrders,
      completedOrders,
      recentOrders,
    });

  } catch (error) {

    res.status(500).json({
      message: error.message,
    });

  }
};