import { useLocation, useNavigate } from "react-router-dom";
import { useEffect } from "react";
import { motion } from "framer-motion";

const Success = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const { state } = location;
  const name = state?.name || "Customer";
  const total = state?.total || 0;
  const orderId = state?.orderId; // ✅ Retrieve real Order ID

  // Redirect to shop if accessed directly (without state)
  useEffect(() => {
    if (!state) {
      navigate("/shop");
    }
  }, [state, navigate]);

  return (
    <div className="min-h-[70vh] flex items-center justify-center bg-gray-50 px-4">
      <div
        className="bg-white shadow-xl rounded-2xl p-8 text-center max-w-md w-full"
      >
        {/* Success Icon */}
        <motion.div
          initial={{ scale: 0 }}
          animate={{ scale: 1 }}
          transition={{ delay: 0.2, type: "spring", stiffness: 200 }}
          className="mx-auto mb-6 bg-green-100 w-20 h-20 rounded-full flex items-center justify-center"
        >
          <svg
            xmlns="http://www.w3.org/2000/svg"
            className="w-10 h-10 text-green-600"
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
            strokeWidth={2}
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              d="M5 13l4 4L19 7"
            />
          </svg>
        </motion.div>

        {/* Success Message */}
        <h2 className="text-2xl font-bold text-gray-800 mb-2">
          Thank You, {name}!
        </h2>
        <p className="text-gray-600 mb-6">
          Your order has been successfully placed. We’ll send you a confirmation
          email shortly.
        </p>

        {/* Order Summary */}
        <div className="bg-gray-50 p-4 rounded-lg mb-6 border">
          <p className="text-gray-700 text-sm mb-1">
             {/* ✅ Display Real Order ID or fallback */}
            <span className="font-medium">Order ID:</span> #{orderId || '---'} 
          </p>
          <p className="text-gray-700 text-sm mb-1">
            <span className="font-medium">Customer:</span> {name}
          </p>
          <p className="text-gray-700 text-sm">
            <span className="font-medium">Total Paid:</span> ${Number(total).toFixed(2)}
          </p>
        </div>

        {/* Buttons */}
        <div className="flex flex-col sm:flex-row justify-center gap-3">
          <button
            onClick={() => navigate("/shop")}
            className="bg-black text-white px-6 py-3 rounded-lg hover:bg-gray-800 transition"
          >
            Continue Shopping
          </button>
          <button
            onClick={() => navigate("/orders")}
            className="border border-gray-400 px-6 py-3 rounded-lg hover:bg-gray-100 transition"
          >
            View My Orders
          </button>
        </div>
      </div>
    </div>
  );
};

export default Success;