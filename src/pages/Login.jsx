import { useState, useCallback, useEffect } from "react";
import { Link, useNavigate } from "react-router-dom";
import api from "../../axios";
import LoadingSpinner from "../components/LoadingSpinner";

const Login = () => {
  const navigate = useNavigate();

  // ✅ FIX: Redirect to home if already logged in
  useEffect(() => {
    const token = localStorage.getItem("auth_token");
    if (token) {
      navigate("/");
    }
  }, [navigate]);

  // 🧠 States
  const [form, setForm] = useState({ email: "", password: "" });
  const [loading, setLoading] = useState(false);
  const [errorMsg, setErrorMsg] = useState("");

  // 🧠 handleChange using useCallback
  const handleChange = useCallback((e) => {
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  }, []);

  // 🔐 handleSubmit optimized
  const handleSubmit = useCallback(
    async (e) => {
      e.preventDefault();
      setErrorMsg("");
      setLoading(true);

      try {
        const response = await api.post("/login", {
          email: form.email,
          password: form.password,
        });

        // ✅ Save token & user
        localStorage.setItem("auth_token", response.data.token);
        localStorage.setItem("user", JSON.stringify(response.data.user));

        // 🛒 Sync cart logic...
        const cart = JSON.parse(localStorage.getItem("cart") || "[]");
        if (cart.length > 0) {
          const itemsForServer = cart.map((item) => ({
            product_id: item.id,
            quantity: item.quantity ?? 1,
          }));

          await api.post("/cart/sync", { items: itemsForServer });

          const res = await api.get("/cart");
          const mapped = res.data.map((ci) => ({
            id: ci.product.id,
            name: ci.product.name,
            price: ci.product.price,
            imageUrl: ci.product.image_url || ci.product.image || "",
            category: ci.product.category || "",
            quantity: ci.quantity,
          }));
          localStorage.setItem("cart", JSON.stringify(mapped));
        }

        navigate("/");
        window.location.reload(); 
      } catch (error) {
        console.error("Login error:", error.response?.data || error);
        setErrorMsg(error.response?.data?.message || "Invalid credentials");
      } finally {
        setLoading(false);
      }
    },
    [form, navigate]
  );

  return (
    <div className="min-h-screen flex flex-col sm:flex-row">
      {/* Left Image */}
      <div className="hidden sm:flex sm:w-1/2 bg-gray-50 items-center justify-center">
        <img
          src="/src/assets/watch2-.png"
          alt="Login illustration"
          className="object-cover w-full h-full"
          loading="lazy"
        />
      </div>

      {/* Right Form */}
      <div className="flex w-full sm:w-1/2 justify-center items-center p-6 bg-white relative">
        {loading && (
          <div className="absolute inset-0 flex justify-center items-center bg-white/70 backdrop-blur-sm z-10">
            <LoadingSpinner />
          </div>
        )}

        <div className="w-full max-w-md">
          <h2 className="text-3xl font-bold text-gray-800 mb-4 text-center">
            Welcome Back 👋
          </h2>
          <p className="text-gray-500 text-center mb-6">
            Sign in to continue shopping
          </p>

          {errorMsg && (
            <div className="bg-red-50 border border-red-300 text-red-600 text-sm rounded-md px-4 py-2 mb-4 text-center">
              {errorMsg}
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-5">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Email Address
              </label>
              <input
                type="email"
                name="email"
                value={form.email}
                onChange={handleChange}
                placeholder="you@example.com"
                required
                className="w-full border border-gray-300 rounded-lg px-4 py-2.5 focus:ring-2 focus:ring-black focus:border-black outline-none transition"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Password
              </label>
              <input
                type="password"
                name="password"
                value={form.password}
                onChange={handleChange}
                placeholder="••••••••"
                required
                className="w-full border border-gray-300 rounded-lg px-4 py-2.5 focus:ring-2 focus:ring-black focus:border-black outline-none transition"
              />
            </div>

            <button
              type="submit"
              disabled={loading}
              className="w-full bg-black text-white py-3 rounded-lg font-semibold hover:bg-gray-800 transition disabled:opacity-70 disabled:cursor-not-allowed"
            >
              {loading ? "Signing In..." : "Sign In"}
            </button>

            <p className="text-center text-sm text-gray-600 mt-4">
              Don’t have an account?{" "}
              <Link
                to="/register"
                className="text-black font-medium hover:underline"
              >
                Create one
              </Link>
            </p>
          </form>
        </div>
      </div>
    </div>
  );
};

export default Login;