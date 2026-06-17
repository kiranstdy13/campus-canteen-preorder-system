const express = require("express");

const router = express.Router();

const orderController = require("../controllers/orderController");


// PLACE ORDER
router.post(
  "/place",
  orderController.placeOrder
);


// GET ALL ORDERS
router.get(
  "/",
  orderController.getOrders
);


// GET USER ORDERS
router.get(
  "/user/:email",
  orderController.getUserOrders
);


// UPDATE ORDER STATUS
router.put(
  "/:id",
  orderController.updateOrderStatus
);

router.put("/cancel/:id", orderController.cancelOrder)

// VERIFY ORDER
router.post(
  "/verify",
  orderController.verifyOrder
);

router.put("/orders/:id", async (req, res) => {

  const { status } = req.body;

  const order = await Order.findById(req.params.id);

  const oldStatus = order.status;

  order.status = status;
  await order.save();

  // 📧 SEND EMAIL HERE
  if (oldStatus !== status) {
    await sendStatusEmail(order, status);
  }

  res.json(order);

});

module.exports = router;
