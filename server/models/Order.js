const mongoose = require("mongoose");

const orderSchema = new mongoose.Schema({

  userName: {
    type: String,
    required: true
  },

  userEmail: {
    type: String,
    required: true
  },

  foodName: {
    type: String,
    required: true
  },

  foodPrice: {
    type: Number,
    required: true
  },

  foodImage: {
    type: String
  },

  qrCode: {
    type: String,
    required: true
  },

  qrCodeImage: {
    type: String,
    required: true
  },

  status: {
    type: String,
    default: "Pending"
  }

}, { timestamps: true });

module.exports = mongoose.model("Order", orderSchema);