const express = require("express");

const router = express.Router();

const upload = require("../middleware/upload");

const {
  addFood,
  getFoods,
  deleteFood,
  updateFood
} = require("../controllers/foodController");


// ADD FOOD
router.post(
  "/add",
  upload.single("image"),
  addFood
);


// GET FOODS
router.get("/", getFoods);


// DELETE FOOD
router.delete("/:id", deleteFood);


// UPDATE FOOD
router.put(
  "/:id",
  upload.single("image"),
  updateFood
);

module.exports = router;