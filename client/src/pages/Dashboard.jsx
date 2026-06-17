import {
  Search,
  LogOut,
  Star,
  UtensilsCrossed,
  Menu,
  X,
} from "lucide-react";

import { useEffect, useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";

function Dashboard() {
  const [foods, setFoods] = useState([]);
  const [search, setSearch] = useState("");
  const [selectedCategory, setSelectedCategory] =
    useState("All");
  const [loading, setLoading] = useState(true);
  const [menuOpen, setMenuOpen] = useState(false);

  const navigate = useNavigate();

  const user =
    JSON.parse(localStorage.getItem("user")) || {};

  // FETCH FOODS
  const fetchFoods = async () => {
    try {
      const res = await axios.get(
        "http://localhost:5000/api/foods"
      );

      setFoods(res.data);
    } catch (error) {
      console.log(error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchFoods();
  }, []);

  // PLACE ORDER
  const placeOrder = async (food) => {
    try {
      const res = await axios.post(
        "http://localhost:5000/api/orders/place",
        {
          userName: user.name,
          userEmail: user.email,
          foodName: food.name,
          foodPrice: food.price,
          foodImage: food.image,
        }
      );

      navigate("/order-success", {
        state: res.data.order,
      });
    } catch (error) {
      alert("Order Failed");
    }
  };

  // DYNAMIC CATEGORIES
  const categories = [
    "All",
    ...new Set(
      foods
        .map((food) => food.category)
        .filter(Boolean)
    ),
  ];

  // FILTER
  const filteredFoods = foods.filter((food) => {
    const searchMatch =
      food.name
        .toLowerCase()
        .includes(search.toLowerCase());

    const categoryMatch =
      selectedCategory === "All" ||
      food.category === selectedCategory;

    return searchMatch && categoryMatch;
  });

  // GREETING
  const hour = new Date().getHours();

  let greeting = "Good Evening";

  if (hour >= 5 && hour < 12) {
      greeting="Good Morning";
    } else if (hour >= 12 && hour < 17) {
      greeting="Good Afternoon";
    } else if (hour >= 17 && hour < 21) {
      greeting="Good Evening";
    } else {
      greeting="Good Night";
    }

  return (
    <div className="min-h-screen bg-orange-50">

      {/* NAVBAR */}
      <div className="bg-white shadow-md px-4 md:px-6 py-4 flex justify-between items-center sticky top-0 z-50">

        <div className="flex items-center gap-3">

          <div className="bg-orange-500 p-2 rounded-xl">
            <UtensilsCrossed className="text-white" />
          </div>

          <h1 className="font-bold text-lg md:text-2xl text-gray-800">
            Campus Canteen
          </h1>

        </div>

        {/* DESKTOP SEARCH */}
        <div className="hidden md:flex items-center bg-white border-2 border-orange-200 px-5 py-3 rounded-full w-[400px] shadow-sm">

          <Search
            className="text-orange-500"
            size={20}
          />

          <input
            type="text"
            placeholder="Search food..."
            value={search}
            onChange={(e) =>
              setSearch(e.target.value)
            }
            className="ml-3 w-full outline-none"
          />

        </div>

        {/* MOBILE MENU */}
        <div className="md:hidden">

          <button
            onClick={() =>
              setMenuOpen(!menuOpen)
            }
          >
            {menuOpen ? (
              <X size={28} />
            ) : (
              <Menu size={28} />
            )}
          </button>

        </div>

        {/* DESKTOP BUTTONS */}
        <div className="hidden md:flex items-center gap-3">

          <button
            onClick={() =>
              navigate("/my-orders")
            }
            className="bg-orange-500 hover:bg-orange-600 text-white px-5 py-2 rounded-xl font-semibold"
          >
            My Orders
          </button>

          <button
            onClick={() => {
              localStorage.removeItem("user");
              navigate("/login");
            }}
            className="bg-red-500 hover:bg-red-600 text-white p-3 rounded-xl"
          >
            <LogOut size={18} />
          </button>

        </div>

      </div>

      {/* MOBILE MENU */}
      {menuOpen && (
        <div className="md:hidden bg-white shadow-lg px-4 py-5">

          <div className="flex items-center bg-orange-100 px-4 py-3 rounded-2xl">

            <Search
              className="text-orange-500"
              size={20}
            />

            <input
              type="text"
              placeholder="Search food..."
              value={search}
              onChange={(e) =>
                setSearch(e.target.value)
              }
              className="bg-transparent outline-none ml-3 w-full"
            />

          </div>

          <div className="mt-4 flex gap-3">

            <button
              onClick={() =>
                navigate("/my-orders")
              }
              className="flex-1 bg-orange-500 text-white py-3 rounded-xl font-semibold"
            >
              My Orders
            </button>

            <button
              onClick={() => {
                localStorage.removeItem("user");
                navigate("/login");
              }}
              className="bg-red-500 text-white px-4 rounded-xl"
            >
              <LogOut size={20} />
            </button>

          </div>

        </div>
      )}

      {/* HERO */}
      <div className="p-4 md:p-6">

        <div className="bg-gradient-to-r from-orange-500 to-yellow-400 rounded-[35px] p-6 md:p-10 text-white shadow-xl flex flex-col md:flex-row justify-between items-center">

          <div>

            <h1 className="text-3xl md:text-5xl font-bold leading-tight">
              {greeting},
              <br />
              {user.name || "Student"} 👋
            </h1>

            <p className="mt-4 text-sm md:text-lg text-orange-100">
              Skip the queue and order your
              favorite meals instantly.
            </p>

          </div>

          <img
            src="https://cdn-icons-png.flaticon.com/512/5787/5787016.png"
            alt="food"
            className="w-52 md:w-72 mt-8 md:mt-0"
          />

        </div>

      </div>

      {/* CATEGORIES */}
      <div className="px-4 md:px-6 mt-4">

        <h2 className="text-2xl font-bold mb-5">
          Categories
        </h2>

        <div className="flex gap-3 overflow-x-auto pb-2">

          {categories.map((category) => (

            <button
              key={category}
              onClick={() =>
                setSelectedCategory(category)
              }
              className={`px-5 py-3 rounded-2xl whitespace-nowrap font-semibold transition-all duration-300 ${
                selectedCategory === category
                  ? "bg-orange-500 text-white shadow-lg"
                  : "bg-white text-gray-700 shadow"
              }`}
            >
              {category}
            </button>

          ))}

        </div>

      </div>

      {/* FOODS */}
      <div className="px-4 md:px-6 py-10">

        <p className="text-gray-500 mb-2">
          {filteredFoods.length} Items Found
        </p>

        <h1 className="text-3xl font-bold mb-8">
          Popular Foods
        </h1>

        {loading ? (
          <div className="text-center text-2xl font-bold text-orange-500">
            Loading Foods...
          </div>
        ) : filteredFoods.length === 0 ? (
          <div className="text-center text-2xl font-bold text-red-500">
            No Food Found
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">

            {filteredFoods.map((food) => (

              <div
                key={food._id}
                className="bg-white rounded-[30px] overflow-hidden shadow-md hover:shadow-2xl hover:-translate-y-3 transition-all duration-300"
              >

                <img
                  src={food.image}
                  alt={food.name}
                  className="h-52 w-full object-cover"
                />

                <div className="p-5">

                  <div className="flex justify-between items-center">

                    <h1 className="text-xl font-bold">
                      {food.name}
                    </h1>

                    <div className="flex items-center gap-1 text-yellow-500">

                      <Star
                        size={18}
                        fill="gold"
                      />

                      4.8

                    </div>

                  </div>

                  <p className="text-gray-500 mt-3 line-clamp-2">
                    {food.description}
                  </p>

                  <div className="mt-5">

                    <h1 className="text-3xl font-bold text-orange-500">
                      ₹{food.price}
                    </h1>

                  </div>

                  <button
                    onClick={() =>
                      placeOrder(food)
                    }
                    className="mt-5 w-full bg-orange-500 hover:bg-orange-600 text-white py-3 rounded-2xl font-bold"
                  >
                    Order Now
                  </button>

                </div>

              </div>

            ))}

          </div>
        )}

      </div>

    </div>
  );
}

export default Dashboard;