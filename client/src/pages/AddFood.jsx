import { useState } from "react";
import axios from "axios";

function AddFood() {

  const [image, setImage] = useState(null);

  const [food, setFood] = useState({
    name: "",
    price: "",
    category: "",
    image: "",
    description: ""
  });

  const handleChange = (e) => {

    setFood({
      ...food,
      [e.target.name]: e.target.value
    });

  };

  const handleSubmit = async (e) => {

  e.preventDefault();

  try {

    const formData = new FormData();

    formData.append("name", food.name);
    formData.append("price", food.price);
    formData.append("category", food.category);
    formData.append("description", food.description);
    formData.append("image", image);
    
    const res = await axios.post(
      "http://localhost:5000/api/foods/add",
      formData
    );

    alert(res.data.message);

    setFood({
      name: "",
      price: "",
      category: "",
      description: ""
    });

    setImage(null);

  } catch (error) {

    console.log(error);

  }

};

  return (

    <div className="min-h-screen bg-orange-50 p-8">

      <div className="max-w-2xl mx-auto bg-white p-8 rounded-3xl shadow-lg">

        <h1 className="text-3xl font-bold text-orange-500 mb-8">
          Add Food Item
        </h1>

        <form onSubmit={handleSubmit}>

          <input
            type="text"
            name="name"
            placeholder="Food Name"
            className="w-full border p-3 rounded-xl mb-4"
            value={food.name}
            onChange={handleChange}
            required
          />

          <input
            type="number"
            name="price"
            placeholder="Price"
            className="w-full border p-3 rounded-xl mb-4"
            value={food.price}
            onChange={handleChange}
            required
          />

          <input
            type="text"
            name="category"
            placeholder="Category"
            className="w-full border p-3 rounded-xl mb-4"
            value={food.category}
            onChange={handleChange}
            required
          />

         <input
          type="file"
          accept="image/*"
          className="w-full border p-3 rounded-xl mb-4"
          onChange={(e) => setImage(e.target.files[0])}
          required
          />

          <textarea
            name="description"
            placeholder="Description"
            className="w-full border p-3 rounded-xl mb-4"
            rows="4"
            value={food.description}
            onChange={handleChange}
            required
          />

          <button
            className="w-full bg-orange-500 hover:bg-orange-600 text-white py-3 rounded-xl font-semibold"
          >
            Add Food
          </button>

        </form>

      </div>

    </div>

  );
}

export default AddFood;