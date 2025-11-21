import { useEffect, useState } from "react";
import { 
  UserCircleIcon, 
  PencilSquareIcon, 
  EnvelopeIcon, 
  IdentificationIcon, 
  ArrowLeftIcon,
  ShoppingBagIcon, // New icon for orders
  CheckIcon,
  XMarkIcon
} from "@heroicons/react/24/outline";
import { useNavigate } from "react-router-dom";
import api from "../../axios"; // Import API for updates

const Profile = () => {
  const [user, setUser] = useState(null);
  const [isEditing, setIsEditing] = useState(false); // State to toggle edit mode
  const [formData, setFormData] = useState({ name: "", email: "" }); // State for form inputs
  const [loading, setLoading] = useState(false);
  
  const navigate = useNavigate();

  useEffect(() => {
    // Fetches user data from local storage
    const savedUser = localStorage.getItem("user");
    if (savedUser) {
      try {
        const parsedUser = JSON.parse(savedUser);
        setUser(parsedUser);
        setFormData({ name: parsedUser.name, email: parsedUser.email }); // Initialize form data
      } catch (error) {
        console.error("Error parsing user data from localStorage:", error);
      }
    }
  }, []);

  const handleEditClick = () => {
    setIsEditing(true);
    // Reset form data to current user values in case of previous cancel
    if (user) setFormData({ name: user.name, email: user.email });
  };

  const handleCancelClick = () => {
    setIsEditing(false);
    if (user) setFormData({ name: user.name, email: user.email });
  };

  const handleInputChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSaveProfile = async () => {
    if (!formData.name || !formData.email) return alert("Fields cannot be empty");
    
    setLoading(true);
    try {
      // Assuming backend route is PUT /user or similar. 
      // Note: Ensure you have a Route::put('/user', ...) in your api.php
      const response = await api.put(`/user/${user.id}`, formData); // Or /user depending on your API routes
      
      // Update local state and localStorage
      const updatedUser = { ...user, ...formData };
      setUser(updatedUser);
      localStorage.setItem("user", JSON.stringify(updatedUser));
      
      setIsEditing(false);
      alert("Profile updated successfully!");
    } catch (error) {
      console.error("Failed to update profile:", error);
      alert("Failed to update profile. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  if (!user) {
    return (
      <div className="flex justify-center items-center min-h-[60vh] px-4">
        <div className="p-8 bg-white rounded-2xl shadow-xl border border-gray-100 text-center">
            <UserCircleIcon className="w-16 h-16 text-indigo-500 mx-auto mb-4" />
            <p className="text-gray-700 text-xl font-medium mb-4">You must be logged in to view this page.</p>
            <button
                onClick={() => navigate('/login')}
                className="w-full bg-black text-white px-6 py-3 rounded-full text-sm font-semibold hover:bg-gray-800 transition-colors duration-300"
            >
                Go to Login
            </button>
        </div>
      </div>
    );
  }
  
  const displayName = user.name || "Guest User";

  return (
    <div className="min-h-screen bg-gray-50 p-4 sm:p-8">
      <div className="max-w-3xl mx-auto bg-white rounded-2xl shadow-2xl overflow-hidden mt-10">
        
        {/* Profile Header Section */}
        <div className="p-8 bg-gray-600 text-white flex items-center justify-between">
            <h2 className="text-3xl font-bold tracking-tight">Account Overview</h2>
            
            {/* Toggle Edit/Save Buttons */}
            {!isEditing ? (
              <button 
                  className="flex items-center gap-2 px-4 py-2 bg-black hover:bg-gray-800 text-white rounded-full transition duration-300 shadow-md text-sm font-medium"
                  onClick={handleEditClick}
              >
                  <PencilSquareIcon className="w-5 h-5" />
                  Edit Profile
              </button>
            ) : (
              <div className="flex gap-2">
                <button 
                    className="flex items-center gap-2 px-4 py-2 bg-red-500 hover:bg-red-600 text-white rounded-full transition duration-300 shadow-md text-sm font-medium"
                    onClick={handleCancelClick}
                    disabled={loading}
                >
                    <XMarkIcon className="w-5 h-5" />
                    Cancel
                </button>
                <button 
                    className="flex items-center gap-2 px-4 py-2 bg-green-600 hover:bg-green-700 text-white rounded-full transition duration-300 shadow-md text-sm font-medium"
                    onClick={handleSaveProfile}
                    disabled={loading}
                >
                    <CheckIcon className="w-5 h-5" />
                    {loading ? "Saving..." : "Save"}
                </button>
              </div>
            )}
        </div>
        
        {/* Profile Details Section */}
        <div className="p-8 sm:p-10">
            
            {/* Avatar and Welcome Area */}
            <div className="flex flex-col sm:flex-row items-center sm:items-start gap-6 border-b pb-8 mb-8">
                <UserCircleIcon className="w-24 h-24 text-gray-500 border-2 border-indigo-100 rounded-full" />
                
                <div className="text-center sm:text-left">
                    <h3 className="text-4xl font-extrabold text-gray-900">{displayName}</h3>
                    <p className="text-lg text-gray-500">Welcome back to MiniStore.</p>
                </div>
            </div>

            {/* Account Information Cards */}
            <div className="space-y-4">
                <h4 className="text-xl font-bold text-gray-700">My Details</h4>
                
                {/* Name Card (Editable) */}
                <div className="flex items-center p-5 bg-gray-50 rounded-xl shadow-sm hover:shadow-md transition duration-200 border border-gray-100">
                    <UserCircleIcon className="w-7 h-7 text-indigo-500 mr-4 flex-shrink-0" />
                    <div className="w-full">
                        <p className="text-sm font-medium text-gray-500">Full Name</p>
                        {isEditing ? (
                          <input 
                            type="text"
                            name="name"
                            value={formData.name}
                            onChange={handleInputChange}
                            className="w-full mt-1 border border-gray-300 rounded px-2 py-1 focus:ring-2 focus:ring-indigo-500 outline-none"
                          />
                        ) : (
                          <p className="text-gray-800 font-semibold">{user.name}</p>
                        )}
                    </div>
                </div>

                {/* Email Card (Editable) */}
                <div className="flex items-center p-5 bg-gray-50 rounded-xl shadow-sm hover:shadow-md transition duration-200 border border-gray-100">
                    <EnvelopeIcon className="w-7 h-7 text-indigo-500 mr-4 flex-shrink-0" />
                    <div className="w-full">
                        <p className="text-sm font-medium text-gray-500">Email Address</p>
                        {isEditing ? (
                          <input 
                            type="email"
                            name="email"
                            value={formData.email}
                            onChange={handleInputChange}
                            className="w-full mt-1 border border-gray-300 rounded px-2 py-1 focus:ring-2 focus:ring-indigo-500 outline-none"
                          />
                        ) : (
                          <p className="text-gray-800 font-semibold">{user.email}</p>
                        )}
                    </div>
                </div>

                {/* User ID Card (NOT Editable) */}
                <div className="flex items-center p-5 bg-gray-50 rounded-xl shadow-sm hover:shadow-md transition duration-200 border border-gray-100 opacity-80">
                    <IdentificationIcon className="w-7 h-7 text-indigo-500 mr-4 flex-shrink-0" />
                    <div>
                        <p className="text-sm font-medium text-gray-500">Unique User ID (Read-only)</p>
                        <p className="text-gray-800 font-mono text-sm break-all">{user.id || 'N/A'}</p>
                    </div>
                </div>

                {/* My Orders Link (New Feature) */}
                <div 
                    onClick={() => navigate('/orders')}
                    className="flex items-center p-5 bg-indigo-50 rounded-xl shadow-sm hover:shadow-md transition duration-200 border border-indigo-100 cursor-pointer group"
                >
                    <ShoppingBagIcon className="w-7 h-7 text-indigo-600 mr-4 flex-shrink-0 group-hover:scale-110 transition-transform" />
                    <div className="flex-grow">
                        <p className="text-sm font-medium text-gray-500">Order History</p>
                        <p className="text-indigo-900 font-bold">View My Orders</p>
                    </div>
                    <ArrowLeftIcon className="w-5 h-5 text-indigo-400 rotate-180" /> 
                </div>
                
                {/* Back to Home Button */}
                <div className="pt-6">
                    <button
                        onClick={() => navigate('/')}
                        className="flex items-center gap-2 text-gray-600 hover:text-gray-800 transition duration-200 text-sm font-medium"
                    >
                        <ArrowLeftIcon className="w-4 h-4" />
                        Continue Shopping
                    </button>
                </div>
            </div>

        </div>
      </div>
    </div>
  );
};

export default Profile;