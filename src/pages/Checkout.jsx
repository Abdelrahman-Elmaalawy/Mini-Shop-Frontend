import { useMemo, useState, useCallback } from "react";
import { useCart } from "../context/CartContext";
import { useNavigate } from "react-router-dom";
import api from "../../axios"; 

const Checkout = () => {
  const { cart, clearCart } = useCart();
  const navigate = useNavigate();
  const [loading, setLoading] = useState(false);

  const [form, setForm] = useState({
    fullName: "",
    address: "",
    city: "",
    paymentMethod: "credit",
  });

  const handleChange = useCallback((e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  }, []);

  // Calculate totals
  const subtotal = useMemo(
    () => cart.reduce((acc, item) => acc + item.price * item.quantity, 0),
    [cart]
  );
  const tax = useMemo(() => subtotal * 0.1, [subtotal]);
  const total = useMemo(() => subtotal + tax, [subtotal, tax]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    if (!form.fullName || !form.address || !form.city) {
      alert("Please fill in all required fields.");
      return;
    }

    setLoading(true);

    // Construct payload matching Laravel Controller validation
    const payload = {
      total: Number(total.toFixed(2)),
      customer_details: {
        fullName: form.fullName,
        address: form.address,
        city: form.city,
        paymentMethod: form.paymentMethod,
      },
      items: cart.map((item) => ({
        product_id: item.id,
        quantity: item.quantity,
        price: item.price,
        name: item.name || "Product", // Ensure name is sent
      })),
    };

    try {
      const response = await api.post("/orders", payload);

      if (response.status === 201) {
        clearCart();
        // Redirect with real order ID from DB
        navigate("/success", {
          state: {
            name: form.fullName,
            total: total,
            orderId: response.data.order_id,
          },
        });
      }
    } catch (error) {
      console.error("Checkout Error:", error);
      const msg = error.response?.data?.message || "Order placement failed.";
      alert(msg);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 py-10 px-4">
      <div className="max-w-6xl mx-auto grid md:grid-cols-3 gap-6">
        
        {/* Form Section */}
        <div className="md:col-span-2 bg-white p-6 rounded-xl shadow-md">
          <h2 className="text-2xl font-semibold mb-4 text-gray-800">Checkout</h2>
          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-gray-600">Full Name</label>
              <input
                type="text"
                name="fullName"
                value={form.fullName}
                onChange={handleChange}
                className="w-full border border-gray-300 rounded-lg px-3 py-2 mt-1 focus:ring-2 focus:ring-black transition"
                required
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-600">Address</label>
              <input
                type="text"
                name="address"
                value={form.address}
                onChange={handleChange}
                className="w-full border border-gray-300 rounded-lg px-3 py-2 mt-1 focus:ring-2 focus:ring-black transition"
                required
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-600">City</label>
              <input
                type="text"
                name="city"
                value={form.city}
                onChange={handleChange}
                className="w-full border border-gray-300 rounded-lg px-3 py-2 mt-1 focus:ring-2 focus:ring-black transition"
                required
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-600">Payment Method</label>
              <select
                name="paymentMethod"
                value={form.paymentMethod}
                onChange={handleChange}
                className="w-full border border-gray-300 rounded-lg px-3 py-2 mt-1 focus:ring-2 focus:ring-black transition"
              >
                <option value="credit">Credit Card</option>
                <option value="paypal">PayPal</option>
                <option value="cash">Cash on Delivery</option>
              </select>
            </div>

            <button
              type="submit"
              disabled={loading}
              className="w-full bg-black text-white py-3 rounded-lg font-semibold hover:bg-gray-800 transition disabled:opacity-70"
            >
              {loading ? "Processing..." : "Confirm Order"}
            </button>
          </form>
        </div>

        {/* Summary Section */}
        <div className="bg-white p-6 rounded-xl shadow-md h-fit">
          <h3 className="text-lg font-semibold border-b pb-3 mb-3">Order Summary</h3>
          {cart.length > 0 ? (
            <div className="space-y-3">
              {cart.map((item) => (
                <div key={item.id} className="flex justify-between items-center pb-2">
                  <div>
                    <p className="font-medium">{item.name}</p>
                    <p className="text-sm text-gray-500">
                       ${item.price} x {item.quantity}
                    </p>
                  </div>
                  {item.imageUrl && (
                    <img src={item.imageUrl} alt={item.name} className="w-12 h-12 object-cover rounded" />
                  )}
                </div>
              ))}

              <div className="pt-4 border-t mt-4 space-y-1 text-sm">
                <div className="flex justify-between text-gray-600">
                  <span>Subtotal</span>
                  <span>${subtotal.toFixed(2)}</span>
                </div>
                <div className="flex justify-between text-gray-600">
                  <span>Tax (10%)</span>
                  <span>${tax.toFixed(2)}</span>
                </div>
                <div className="flex justify-between font-bold text-lg pt-2 border-t text-gray-900">
                  <span>Total</span>
                  <span>${total.toFixed(2)}</span>
                </div>
              </div>
            </div>
          ) : (
            <p className="text-gray-500 text-center py-4">Your cart is empty.</p>
          )}
        </div>

      </div>
    </div>
  );
};

export default Checkout;