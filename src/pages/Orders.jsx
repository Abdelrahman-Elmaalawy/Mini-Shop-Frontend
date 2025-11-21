import { useEffect, useState } from "react";
import api from "../../axios"; // Ensure this path is correct for your project structure
import { useNavigate } from "react-router-dom";
import LoadingSpinner from "../components/LoadingSpinner"; // Using your provided spinner

/**
 * Renders the user's order history page.
 * Fetches and displays a list of orders associated with the authenticated user.
 */
const Orders = () => {
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();

  useEffect(() => {
    /**
     * Fetches the user's order history from the backend.
     * Redirects to login if the user is not authenticated.
     */
    const fetchOrders = async () => {
      // Verify user authentication by checking for the token
      if (!localStorage.getItem("auth_token")) {
        setLoading(false);
        // Redirect to login if not authenticated
        navigate("/login"); 
        return; 
      }

      try {
        // Fetch orders from the API
        const response = await api.get("/orders");
        setOrders(response.data);
      } catch (error) {
        console.error("Error fetching orders:", error);
        // Handle token expiration or unauthorized access
        if (error.response?.status === 401) {
             navigate("/login");
        }
        setOrders([]);
      } finally {
        setLoading(false);
      }
    };

    fetchOrders();
  }, [navigate]); // Dependency array includes navigate to respect ESLint rules

  // Display the loading spinner component while fetching data
  if (loading) {
    return <LoadingSpinner />;
  }
  
  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 py-10 min-h-[70vh]">
      <h1 className="text-3xl font-bold mb-8 text-center sm:text-left text-gray-800">
        My Orders
      </h1>

      {orders.length === 0 ? (
        // Rendered when no orders are found
        <div className="text-center py-10 border rounded-lg bg-white shadow-sm">
          <p className="text-lg mb-4 text-gray-600">You have no previous orders.</p>
          <button
            onClick={() => navigate("/shop")}
            className="bg-black text-white px-6 py-3 rounded-lg hover:bg-gray-800 transition font-medium"
          >
            Start Shopping
          </button>
        </div>
      ) : (
        // Render list of orders
        <div className="space-y-6">
          {orders.map((order) => (
            <div
              key={order.id}
              className="bg-white p-6 rounded-lg shadow-xl border border-gray-100"
            >
              {/* Order Header: ID, Date, Status */}
              <div className="flex justify-between items-start border-b pb-4 mb-4">
                <div>
                  <h2 className="text-xl font-bold text-gray-800">
                    Order <span className="text-gray-500">#{order.id}</span>
                  </h2>
                  <p className="text-sm text-gray-500 mt-1">
                    Placed on: {new Date(order.created_at).toLocaleDateString()}
                  </p>
                </div>
                <div className="text-right">
                  <p className="text-sm font-medium text-gray-500">Status</p>
                  <p className={`font-bold text-lg ${
                    order.status === 'Delivered' ? 'text-green-600' : 'text-blue-600'
                  }`}>
                    {order.status}
                  </p>
                </div>
              </div>

              {/* Order Items List */}
              <div className="space-y-3">
                {order.items && order.items.map((item, index) => (
                  <div
                    key={index}
                    className="flex justify-between items-center text-sm"
                  >
                    <p className="text-gray-700">
                      {item.name} <span className="text-gray-500">x{item.quantity}</span>
                    </p>
                    <p className="font-medium">${(item.price * item.quantity).toFixed(2)}</p>
                  </div>
                ))}
              </div>

              {/* Order Total */}
              <div className="pt-4 mt-4 border-t flex justify-between items-center">
                <p className="text-lg font-semibold text-gray-800">Order Total:</p>
                <p className="text-xl font-bold text-black">${order.total.toFixed(2)}</p>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default Orders;