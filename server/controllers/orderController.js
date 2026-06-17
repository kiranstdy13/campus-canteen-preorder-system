const Order = require("../models/Order");
const QRCode = require("qrcode");
const { v4: uuidv4 } = require("uuid");
const sendStatusEmail = require("../utils/sendStatusEmail");


// ======================
// PLACE ORDER
// ======================
exports.placeOrder = async (req, res) => {

  try {

    const {
      userName,
      userEmail,
      foodName,
      foodPrice,
      foodImage
    } = req.body;

    const qrCodeText = uuidv4();

    const qrCodeImage = await QRCode.toDataURL(
      qrCodeText,
      {
        width: 600,
        margin: 2,
      }
    );

    const order = await Order.create({

      userName,
      userEmail,

      foodName,
      foodPrice,
      foodImage,

      qrCode: qrCodeText,
      qrCodeImage,

      status: "Pending"

    });

    res.status(201).json({

      message: "Order Placed Successfully",

      order

    });

  } catch (error) {

    console.log(error);

    console.log(
      "SERVER RESPONSE:",
      error.response?.data
    );

    alert(
      error.response?.data?.message ||
      "Order Failed"
    );

  }
};


// ======================
// GET ALL ORDERS
// ======================
exports.getOrders = async (req, res) => {

  try {

    const orders = await Order.find()
      .sort({ createdAt: -1 });

    res.status(200).json(orders);

  } catch (error) {

    res.status(500).json({

      message: error.message

    });

  }

};


// ======================
// GET USER ORDERS
// ======================
exports.getUserOrders = async (req, res) => {

  try {

    const orders = await Order.find({

      userEmail: req.params.email

    }).sort({

      createdAt: -1

    });

    res.status(200).json(orders);

  } catch (error) {

    res.status(500).json({

      message: error.message

    });

  }

};


// UPDATE STATUS
// ======================
exports.updateOrderStatus = async (req, res) => {

  try {

    const { status } = req.body;

    const order = await Order.findById(
      req.params.id
    );

    if (!order) {

      return res.status(404).json({

        message: "Order Not Found"

      });

    }

    // ADMIN CANNOT COMPLETE
    if (status === "Completed") {

      return res.status(400).json({

        message:
          "Completed status can only be updated through QR Scanner"

      });

    }

    // ALLOWED STATUS
    const allowedStatus = [

      "Pending",
      "Preparing",
      "Ready"

    ];

    if (!allowedStatus.includes(status)) {

      return res.status(400).json({

        message: "Invalid Status"

      });

    }

    // SAME STATUS CHECK
    if (order.status === status) {

      return res.status(400).json({

        message: `Order is already ${status}`

      });

    }

    // UPDATE STATUS
    order.status = status;

    await order.save();

    // SEND EMAIL TO USER
    await sendStatusEmail(

      order,

      status

    );

    res.status(200).json({

      message: `Order status updated to ${status}`,

      order

    });

  } catch (error) {

    console.log(error);

    res.status(500).json({

      message: error.message

    });

  }

};


// ======================
// VERIFY QR CODE
// ======================
exports.verifyOrder = async (req, res) => {

  try {

    const { qrCode } = req.body;

    const order = await Order.findOne({

      qrCode

    });

    if (!order) {

      return res.status(404).json({

        message: "Invalid QR Code"

      });

    }

    if (order.status === "Completed") {

      return res.status(400).json({

        message:
          "Order Already Completed"

      });

    }

    if (order.status !== "Ready") {

      return res.status(400).json({

        message:
          "Order Is Not Ready Yet"

      });

    }

    order.status = "Completed";

    await order.save();

    // EMAIL USER
    await sendStatusEmail(
      order,
      "Completed"
    );

    res.status(200).json({

      message:
        `Order Delivered To ${order.userName}`,

      order

    });

  } catch (error) {

    console.log(error);

    res.status(500).json({

      message: error.message

    });

  }

};

exports.cancelOrder = async (req, res) => {
  try {

    const order = await Order.findById(req.params.id);

    if (!order) {
      return res.status(404).json({
        message: "Order Not Found"
      });
    }

    order.status = "Cancelled";

    await order.save();

    res.status(200).json({
      message: "Order Cancelled",
      order
    });

  } catch (error) {

    res.status(500).json({
      message: error.message
    });

  }
};