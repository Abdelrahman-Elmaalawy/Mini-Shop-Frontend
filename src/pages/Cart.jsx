import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { useCart } from "../context/CartContext";
import { mobilePlaceholder, watchPlaceholder } from "../services/products";
import LoadingSpinner from "../components/LoadingSpinner";

const Cart = () => {
  const { cart, removeFromCart, updateQuantity, getTotal } = useCart();
  const [loading, setLoading] = useState(true);

  // === Simulate loading for smoother UX ===
  useEffect(() => {
    const timer = setTimeout(() => setLoading(false), 500);
    return () => clearTimeout(timer);
  }, []);

  // === Fallback image logic ===
  const getFallback = (category) => {
    if (category === "watch") {
      const index = Math.floor(Math.random() * watchPlaceholder.length);
      return watchPlaceholder[index];
    }
    if (category === "mobile") {
      const index = Math.floor(Math.random() * mobilePlaceholder.length);
      return mobilePlaceholder[index];
    }
    return "https://via.placeholder.com/150";
  };

  // === Show spinner while preparing cart ===
  if (loading) {
    return <LoadingSpinner />;
  }

  // === Empty cart case ===
  if (cart.length === 0) {
    return (
      <div className="text-center py-20">
        <h2 className="text-2xl font-semibold mb-3">Your cart is empty 🛒</h2>
        <p className="text-gray-600 mb-6">
          Looks like you haven’t added anything yet.
        </p>
        <Link
          to="/shop"
          className="inline-block bg-black text-white px-6 py-3 rounded-lg font-medium hover:bg-gray-800 transition duration-300"
        >
          Go Shopping
        </Link>
      </div>
    );
  }

  // === Main Cart UI ===
  return (
    <section className="max-w-5xl mx-auto px-4 sm:px-6 py-10">
      <h1 className="text-3xl font-bold mb-8 text-center sm:text-left">
        Your Shopping Cart
      </h1>

      <div className="space-y-6">
        {/* === Cart Items === */}
        {cart.map((item) => (
          <div
            key={item.id}
            className="flex flex-col sm:flex-row items-center justify-between border-b border-gray-200 pb-5 bg-white shadow-sm rounded-lg p-4 hover:shadow-md transition"
          >
            {/* Product info */}
            <div className="flex items-center gap-4">
              <img
                src={item.imageUrl || getFallback(item.category)}
                alt={item.name}
                className="w-24 h-24 object-cover rounded-lg border border-gray-200"
                onError={(e) => {
                  e.target.onerror = null;
                  e.target.src = getFallback(item.category);
                }}
              />
              <div>
                <h2 className="font-semibold text-lg w-60 line-clamp-2 text-gray-800">
                  {item.name}
                </h2>
                <p className="text-gray-500">${item.price}</p>
              </div>
            </div>

            {/* Quantity controls */}
            <div className="flex items-center gap-2 mt-4 sm:mt-0">
              <button
                onClick={() => updateQuantity(item.id, item.quantity - 1)}
                disabled={item.quantity <= 1}
                className="px-3 py-1 bg-gray-200 rounded hover:bg-gray-300 disabled:opacity-50 transition"
              >
                -
              </button>
              <span className="min-w-[24px] text-center font-medium">
                {item.quantity}
              </span>
              <button
                onClick={() => updateQuantity(item.id, item.quantity + 1)}
                className="px-3 py-1 bg-gray-200 rounded hover:bg-gray-300 transition"
              >
                +
              </button>
            </div>

            {/* Total & remove */}
            <div className="flex items-center gap-4 mt-4 sm:mt-0">
              <p className="text-lg font-semibold text-gray-800">
                ${(item.price * item.quantity).toFixed(2)}
              </p>
              <button
                onClick={() => removeFromCart(item.id)}
                className="text-white bg-red-500 hover:bg-red-600 px-4 py-1.5 rounded transition"
              >
                Remove
              </button>
            </div>
          </div>
        ))}

        {/* === Summary Section === */}
        <div className="flex flex-col sm:flex-row justify-between items-center mt-8 border-t pt-6">
          <h2 className="text-xl font-semibold mb-3 sm:mb-0">Total:</h2>
          <p className="text-2xl font-bold text-green-600">
            ${getTotal().toFixed(2)}
          </p>
        </div>

        {/* === Checkout Button === */}
        <div className="flex justify-center sm:justify-end mt-6">
          <Link
            to="/checkout"
            className="bg-black text-white px-8 py-3 rounded-lg font-medium hover:bg-gray-800 transition duration-300"
          >
            Proceed to Checkout
          </Link>
        </div>
      </div>
    </section>
  );
};

export default Cart;
