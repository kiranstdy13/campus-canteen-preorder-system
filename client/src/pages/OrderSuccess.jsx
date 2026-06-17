import { useLocation, useNavigate } from "react-router-dom";

import { CheckCircle } from "lucide-react";

function OrderSuccess() {

  const location = useLocation();

  const navigate = useNavigate();

  const order = location.state;

  console.log(order);

  // NO ORDER
  if (!order) {

    return (

      <div className="min-h-screen flex items-center justify-center bg-orange-50">

        <div className="bg-white p-10 rounded-3xl shadow-xl text-center">

          <h1 className="text-3xl font-bold text-red-500 mb-4">
            No Order Found
          </h1>

          <button
            onClick={() => navigate("/dashboard")}
            className="bg-orange-500 text-white px-6 py-3 rounded-xl"
          >
            Back to Dashboard
          </button>

        </div>

      </div>

    );

  }

  return (

    <div className="min-h-screen bg-orange-50 flex items-center justify-center p-6">

      <div className="bg-white p-10 rounded-[40px] shadow-2xl max-w-xl w-full text-center">

        {/* ICON */}
        <CheckCircle
          size={90}
          className="text-green-500 mx-auto mb-6"
        />

        {/* TITLE */}
        <h1 className="text-4xl font-bold text-gray-800 mb-3">
          Order Placed Successfully
        </h1>

        <p className="text-gray-500 text-lg mb-8">
          Show this QR code at the canteen counter
        </p>

        {/* QR CODE */}
        <div className="bg-white border-4 border-orange-100 rounded-3xl p-6 flex justify-center">

          {order.qrCodeImage ? (

            <img
              src={order.qrCodeImage}
              alt="QR Code"
              className="w-72 h-72 object-contain"
            />

          ) : (

            <p className="text-red-500 font-bold">
              QR Code Not Available
            </p>

          )}

        </div>

        {/* DETAILS */}
        <div className="mt-8 space-y-4 text-left">

          <div className="flex justify-between">

            <span className="font-semibold text-gray-500">
              Food
            </span>

            <span className="font-bold">
              {order.foodName}
            </span>

          </div>

          <div className="flex justify-between">

            <span className="font-semibold text-gray-500">
              Price
            </span>

            <span className="font-bold text-orange-500">
              ₹{order.foodPrice}
            </span>

          </div>

          <div className="flex justify-between">

            <span className="font-semibold text-gray-500">
              Status
            </span>

            <span className="font-bold text-green-500">
              {order.status}
            </span>

          </div>

        </div>

        {/* BUTTON */}
        <button
          onClick={() => navigate("/dashboard")}
          className="mt-10 w-full bg-orange-500 hover:bg-orange-600 text-white py-4 rounded-2xl font-bold"
        >
          Back to Dashboard
        </button>

      </div>

    </div>

  );

}

export default OrderSuccess;