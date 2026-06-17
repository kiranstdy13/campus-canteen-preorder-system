const express = require("express");

const router = express.Router();

const Food = require("../models/Food");

const Order = require("../models/Order");

const User = require("../models/User");


// ADMIN STATS
router.get("/stats", async (req, res) => {
  try {

    const totalOrders =
      await Order.countDocuments();

    const totalFoods =
      await Food.countDocuments();

    const totalUsers =
      await User.countDocuments();

    const revenue = await Order.aggregate([
      {
        $group: {
          _id: null,
          total: {
            $sum: "$foodPrice"
          }
        }
      }
    ]);

    // RECENT ORDERS
    const recentOrders = await Order.find()
      .sort({ createdAt: -1 })
      .limit(5);

    res.status(200).json({
      totalOrders,
      totalFoods,
      totalUsers,
      totalRevenue:
        revenue[0]?.total || 0,

      recentOrders
    });

  } catch (error) {

    res.status(500).json({
      message: error.message
    });

  }
});

module.exports = router;