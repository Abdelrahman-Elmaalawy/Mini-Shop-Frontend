import { useState, useCallback, useMemo } from "react";
import { Link, useNavigate } from "react-router-dom";
import api from "../../axios";
import LoadSpinner from "../components/LoadingSpinner"; // ✅ تأكد من وجوده في هذا المسار

const Register = () => {
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    password: "",
    password_confirmation: "",
  });

  const [loading, setLoading] = useState(false);

  const handleChange = useCallback((e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  }, []);

  const isFormValid = useMemo(() => {
    return (
      formData.name.trim() &&
      formData.email.includes("@") &&
      formData.password.length >= 6 &&
      formData.password === formData.password_confirmation
    );
  }, [formData]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!isFormValid) return alert("Please fill all fields correctly.");

    setLoading(true);

    try {
      const { data } = await api.post("/register", {
        name: formData.name,
        email: formData.email,
        password: formData.password,
      });

      localStorage.setItem("auth_token", data.token);
      localStorage.setItem("user", JSON.stringify(data.user));

      // 🔄 Sync cart with backend after registration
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

      alert("Registration successful!");
      navigate("/");
    } catch (error) {
      console.error("Registration error:", error.response?.data || error);
      alert(error.response?.data?.message || "Registration failed.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="flex items-center justify-center min-h-screen bg-gray-50 px-4 relative">
      {loading && (
        <div className="absolute inset-0 bg-white/70 flex justify-center items-center z-50">
          <LoadSpinner size="lg" />
        </div>
      )}

      <div className="w-full max-w-md bg-white shadow-lg rounded-2xl p-8 transition-all duration-300">
        <h2 className="text-2xl font-bold text-center mb-6 text-gray-800">
          Create an Account
        </h2>

        <form onSubmit={handleSubmit} className="space-y-4">
          {["name", "email", "password", "password_confirmation"].map((field) => (
            <div key={field}>
              <label className="block text-sm font-medium text-gray-700 mb-1 capitalize">
                {field === "password_confirmation" ? "Confirm Password" : field}
              </label>
              <input
                type={field.includes("password") ? "password" : "text"}
                name={field}
                value={formData[field]}
                onChange={handleChange}
                required
                className="w-full border border-gray-300 px-3 py-2 rounded-lg focus:ring-2 focus:ring-black focus:outline-none"
              />
            </div>
          ))}

          <button
            type="submit"
            disabled={loading}
            className={`w-full bg-black text-white py-2 rounded-lg font-semibold transition-colors duration-300 ${
              loading ? "opacity-70 cursor-not-allowed" : "hover:bg-gray-800"
            }`}
          >
            Register
          </button>

          <p className="text-sm text-center text-gray-600 mt-4">
            Already have an account?{" "}
            <Link
              to="/login"
              className="text-black font-semibold hover:underline"
            >
              Login
            </Link>
          </p>
        </form>
      </div>
    </div>
  );
};

export default Register;
