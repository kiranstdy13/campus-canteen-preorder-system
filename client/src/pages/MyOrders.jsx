import { useEffect, useState } from "react";
import axios from "axios";

import {
  Clock3,
  CheckCircle,
  QrCode,
  XCircle
} from "lucide-react";

function MyOrders() {

  const [orders, setOrders] = useState([]);

  const user = JSON.parse(
    localStorage.getItem("user")
  );

  const fetchOrders = async () => {

    try {

      const res = await axios.get(
        `http://localhost:5000/api/orders/user/${user.email}`
      );

      setOrders(res.data);

    } catch (error) {

      console.log(error);

    }

  };

  const cancelOrder = async (id) => {

    try {

      await axios.put(
        `http://localhost:5000/api/orders/cancel/${id}`
      );

      alert("Order Cancelled");

      fetchOrders();

    } catch (error) {

      alert(
        error.response?.data?.message
      );

    }

  };

  useEffect(() => {

    fetchOrders();

    const interval = setInterval(() => {

      fetchOrders();

    }, 3000);

    return () => clearInterval(interval);

  }, []);

  return (

    <div className="min-h-screen bg-orange-50 p-4 md:p-8">

      <h1 className="text-4xl font-bold text-orange-500 mb-10">

        My Orders

      </h1>

      {orders.length === 0 ? (

        <div className="text-center text-2xl font-bold text-gray-500">

          No Orders Found

        </div>

      ) : (

        <div className="grid gap-6">

          {orders.map((order) => (

            <div
              key={order._id}
              className="bg-white rounded-3xl shadow-lg p-6 flex flex-col lg:flex-row items-center justify-between gap-6"
            >

              {/* FOOD IMAGE */}
              <img
                src={order.foodImage}
                alt={order.foodName}
                className="w-40 h-40 rounded-2xl object-cover"
              />

              {/* DETAILS */}
              <div className="flex-1">

                <h1 className="text-3xl font-bold">

                  {order.foodName}

                </h1>

                <h2 className="text-orange-500 text-2xl font-bold mt-2">

                  ₹{order.foodPrice}

                </h2>

                <div className="mt-5">

                  {order.status === "Pending" && (

                    <div className="flex items-center gap-2 text-orange-500 font-bold">

                      <Clock3 size={22} />

                      Pending

                    </div>

                  )}

                  {order.status === "Preparing" && (

                    <div className="flex items-center gap-2 text-yellow-500 font-bold">

                      🍳 Preparing

                    </div>

                  )}

                  {order.status === "Ready" && (

                    <div className="flex items-center gap-2 text-blue-500 font-bold">

                      ✅ Ready For Pickup

                    </div>

                  )}

                  {order.status === "Completed" && (

                    <div className="flex items-center gap-2 text-green-600 font-bold">

                      <CheckCircle size={22} />

                      Order Completed

                    </div>

                  )}

                  {order.status === "Cancelled" && (

                    <div className="flex items-center gap-2 text-red-500 font-bold">

                      <XCircle size={22} />

                      Order Cancelled

                    </div>

                  )}

                </div>

                {/* CANCEL BUTTON */}
                {order.status === "Pending" && (

                  <button
                    onClick={() =>
                      cancelOrder(order._id)
                    }
                    className="mt-5 bg-red-500 hover:bg-red-600 text-white px-5 py-3 rounded-xl font-bold"
                  >

                    Cancel Order

                  </button>

                )}

              </div>

              {/* QR CODE */}
              {order.status !== "Cancelled" && (

                <div className="text-center">

                  <img
                    src={order.qrCodeImage}
                    alt="QR Code"
                    className="w-56 h-56 mx-auto border-4 border-orange-100 rounded-3xl p-2 bg-white"
                  />

                  <p className="mt-3 text-gray-500 font-semibold flex items-center justify-center gap-2">

                    <QrCode size={18} />

                    Show QR At Counter

                  </p>

                </div>

              )}

            </div>

          ))}

        </div>

      )}

    </div>

  );

}

export default MyOrders;