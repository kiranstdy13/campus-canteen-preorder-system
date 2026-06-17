import { useEffect, useState } from "react";
import axios from "axios";

function ManageFoods() {

  const [foods, setFoods] = useState([]);

  const fetchFoods = async () => {

    const res = await axios.get(
      "http://localhost:5000/api/foods"
    );

    setFoods(res.data);
  };

  useEffect(() => {
    fetchFoods();
  }, []);

  const deleteFood = async (id) => {

    if(window.confirm("Delete this food?")){

      await axios.delete(
        `http://localhost:5000/api/foods/${id}`
      );

      fetchFoods();
    }
  };

  return (

    <div className="min-h-screen bg-orange-50 p-8">

      <h1 className="text-4xl font-bold text-orange-500 mb-8">
        Manage Foods
      </h1>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">

        {foods.map((food) => (

          <div
            key={food._id}
            className="bg-white rounded-3xl overflow-hidden shadow-lg"
          >

            <img
              src={food.image}
              alt={food.name}
              className="h-52 w-full object-cover"
            />

            <div className="p-5">

              <h2 className="text-2xl font-bold mb-2">
                {food.name}
              </h2>

              <p className="text-orange-500 font-bold mb-2">
                ₹{food.price}
              </p>

              <p className="text-gray-500 mb-4">
                {food.description}
              </p>

              <button
                onClick={() => deleteFood(food._id)}
                className="w-full bg-red-500 hover:bg-red-600 text-white py-3 rounded-xl"
              >
                Delete
              </button>

              

            </div>

          </div>

        ))}

      </div>

    </div>

  );
}

export default ManageFoods;