import { useEffect, useState } from "react";

import axios from "axios";

import {
  Clock3,
  ChefHat,
  RefreshCw,
} from "lucide-react";

function AdminOrders() {

  const [orders, setOrders] = useState([]);

  const [loading, setLoading] = useState(true);

  // FETCH ORDERS
  const fetchOrders = async () => {

    try {

      const res = await axios.get(
        "http://localhost:5000/api/orders"
      );

      setOrders(res.data);

    } catch (error) {

      console.log(error);

    } finally {

      setLoading(false);

    }

  };

  useEffect(() => {

    fetchOrders();

    // LIVE REFRESH
    const interval = setInterval(() => {

      fetchOrders();

    }, 3000);

    return () => clearInterval(interval);

  }, []);

  // UPDATE STATUS
  const updateStatus = async (id, status) => {

    try {

      await axios.put(

        `http://localhost:5000/api/orders/${id}`,

        { status }

      );

      fetchOrders();

    } catch (error) {

      console.log(error);

    }

  };

  return (

    <div className="min-h-screen bg-orange-50 p-4 md:p-8">

      {/* HEADER */}
      <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4 mb-10">

        <div>

          <h1 className="text-4xl font-bold text-orange-500">

            Admin Orders

          </h1>

          <p className="text-gray-500 mt-2">

            Manage customer food orders

          </p>

        </div>

        <button
          onClick={fetchOrders}
          className="bg-orange-500 hover:bg-orange-600 text-white px-5 py-3 rounded-2xl flex items-center gap-2 font-semibold"
        >

          <RefreshCw size={20} />

          Refresh

        </button>

      </div>

      {/* LOADING */}
      {loading ? (

        <div className="text-center text-2xl font-bold text-orange-500">

          Loading Orders...

        </div>

      ) : orders.length === 0 ? (

        <div className="text-center text-2xl font-bold text-red-500">

          No Orders Found

        </div>

      ) : (

        <div className="grid grid-cols-1 gap-8">

          {orders.map((order) => (

            <div
              key={order._id}
              className="bg-white rounded-[35px] shadow-lg p-6 md:p-8"
            >

              <div className="flex flex-col lg:flex-row gap-8">

                {/* FOOD IMAGE */}
                <div className="flex justify-center">

                  <img
                    src={order.foodImage}
                    alt={order.foodName}
                    className="w-40 h-40 object-cover rounded-3xl shadow-md"
                  />

                </div>

                {/* DETAILS */}
                <div className="flex-1">

                  <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">

                    <div>

                      <h1 className="text-3xl font-bold text-gray-800">

                        {order.foodName}

                      </h1>

                      <p className="text-orange-500 font-bold text-2xl mt-2">

                        ₹{order.foodPrice}

                      </p>

                    </div>

                    {/* STATUS */}
                    <div>

                      <span
                        className={`px-5 py-3 rounded-2xl text-white font-bold text-lg ${
                          order.status === "Completed"
                            ? "bg-green-500"
                            : order.status === "Preparing"
                            ? "bg-yellow-500"
                            : order.status === "Ready"
                            ? "bg-blue-500"
                            : "bg-orange-500"
                        }`}
                      >

                        {order.status}

                      </span>

                    </div>

                  </div>

                  {/* USER INFO */}
                  <div className="mt-6 space-y-2">

                    <p className="text-lg">

                      <span className="font-bold text-gray-700">
                        Customer:
                      </span>{" "}

                      {order.userName}

                    </p>

                    <p className="text-gray-500">

                      {order.userEmail}

                    </p>

                  </div>

                  {/* ACTION BUTTONS */}
                  <div className="flex flex-wrap gap-4 mt-8">

                    {/* PENDING → PREPARING */}
                    {order.status === "Pending" && (

                      <button
                        onClick={() =>
                          updateStatus(
                            order._id,
                            "Preparing"
                          )
                        }
                        className="bg-yellow-500 hover:bg-yellow-600 text-white px-5 py-3 rounded-2xl font-bold flex items-center gap-2"
                      >

                        <Clock3 size={20} />

                        Start Preparing

                      </button>

                    )}

                    {/* PREPARING → READY */}
                    {order.status === "Preparing" && (

                      <button
                        onClick={() =>
                          updateStatus(
                            order._id,
                            "Ready"
                          )
                        }
                        className="bg-blue-500 hover:bg-blue-600 text-white px-5 py-3 rounded-2xl font-bold flex items-center gap-2"
                      >

                        <ChefHat size={20} />

                        Mark Ready

                      </button>

                    )}

                    {/* READY MESSAGE */}
                    {order.status === "Ready" && (

                      <div className="bg-blue-100 text-blue-600 px-5 py-3 rounded-2xl font-bold">

                        Waiting For QR Scan Pickup

                      </div>

                    )}

                    {/* COMPLETED */}
                    {order.status === "Completed" && (

                      <div className="bg-green-100 text-green-600 px-5 py-3 rounded-2xl font-bold">

                        Order Delivered Successfully

                      </div>

                    )}

                  </div>

                </div>

              </div>

            </div>

          ))}

        </div>

      )}

    </div>

  );

}

export default AdminOrders;