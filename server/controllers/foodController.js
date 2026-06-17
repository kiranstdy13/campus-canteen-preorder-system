const Food = require("../models/Food");


// ADD FOOD
exports.addFood = async (req, res) => {

  try {

    if (!req.file) {

      return res.status(400).json({
        message: "Please upload image"
      });

    }

    const food = await Food.create({

      name: req.body.name,
      price: req.body.price,
      category: req.body.category,
      description: req.body.description,

      image:
        `http://localhost:5000/uploads/${req.file.filename}`

    });

    res.status(201).json({
      message: "Food Added Successfully",
      food
    });

  } catch (error) {

    console.log(error);

    res.status(500).json({
      message: error.message
    });

  }

};


// GET FOODS
exports.getFoods = async (req, res) => {

  try {

    const foods = await Food.find().sort({
      createdAt: -1
    });

    res.status(200).json(foods);

  } catch (error) {

    res.status(500).json({
      message: error.message
    });

  }

};


// DELETE FOOD
exports.deleteFood = async (req, res) => {

  try {

    await Food.findByIdAndDelete(req.params.id);

    res.status(200).json({
      message: "Food Deleted"
    });

  } catch (error) {

    res.status(500).json({
      message: error.message
    });

  }

};


// UPDATE FOOD
exports.updateFood = async (req, res) => {

  try {

    const updatedFood = await Food.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true }
    );

    res.status(200).json({
      message: "Food Updated",
      updatedFood
    });

  } catch (error) {

    res.status(500).json({
      message: error.message
    });

  }

};