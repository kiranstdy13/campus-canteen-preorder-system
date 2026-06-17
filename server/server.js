const express = require("express");

const mongoose = require("mongoose");

const cors = require("cors");

const dotenv = require("dotenv");

dotenv.config();

const app = express();


// ROUTES
const authRoutes = require("./routes/authRoutes");

const foodRoutes = require("./routes/foodRoutes");

const orderRoutes = require("./routes/orderRoutes");

const adminRoutes = require("./routes/adminRoutes");


// MIDDLEWARE
app.use(cors());

app.use(express.json());

app.use("/uploads", express.static("uploads"));


// DATABASE
mongoose.connect(process.env.MONGO_URI)

.then(() => console.log("MongoDB Connected"))

.catch((err) => console.log(err));


// API ROUTES
app.use("/api/auth", authRoutes);

app.use("/api/foods", foodRoutes);

app.use("/api/orders", orderRoutes);

app.use("/api/admin", adminRoutes);



// SERVER
const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {

  console.log(`Server Running on Port ${PORT}`);

});