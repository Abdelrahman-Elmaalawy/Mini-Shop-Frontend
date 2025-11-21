import { Link, Outlet, useLocation } from "react-router-dom";
import { CubeIcon, PlusCircleIcon, ArrowLeftIcon, HomeIcon } from "@heroicons/react/24/outline";
import { UsersIcon } from "@heroicons/react/24/solid";

const Admin = () => {
  const location = useLocation();

  return (
    <div className="min-h-[70vh] py-8">
      <h1 className="text-3xl font-bold text-gray-900 mb-6 border-b pb-3">
        Admin Dashboard
      </h1>

      <div className="flex flex-col lg:flex-row gap-8">
        {/* Sidebar Navigation */}
        <nav className="lg:w-64 flex-shrink-0 bg-white p-6 rounded-xl shadow-lg border border-gray-100">
          <h2 className="text-xl font-semibold mb-4 text-gray-800">
            Management
          </h2>
          <ul className="space-y-2">
            <li>
              <Link
                to="/admin/products/manage"
                className={`flex items-center gap-3 p-3 rounded-lg transition duration-200 ${
                  location.pathname.includes("/admin/products/manage")
                    ? "bg-black text-white"
                    : "text-gray-700 hover:bg-gray-100"
                }`}
              >
                <CubeIcon className="w-5 h-5" />
                Manage Products
              </Link>
            </li>
            <li>
              <Link
                to="/admin/users/manage"
                className={`flex items-center gap-3 p-3 rounded-lg transition duration-200 ${
                  location.pathname.includes("/admin/users/manage")
                    ? "bg-black text-white"
                    : "text-gray-700 hover:bg-gray-100"
                }`}
              >
                <UsersIcon className="w-5 h-5" />
                Manage Users
              </Link>
            </li>
            <li>
              <Link
                to="/admin/products/add"
                className={`flex items-center gap-3 p-3 rounded-lg transition duration-200 ${
                  location.pathname.includes("/admin/products/add")
                    ? "bg-black text-white"
                    : "text-gray-700 hover:bg-gray-100"
                }`}
              >
                <PlusCircleIcon className="w-5 h-5" />
                Add New Product
              </Link>
            </li>
          </ul>
          
          <div className="pt-6 mt-6 border-t">
            <Link
                to="/"
                className="flex items-center gap-2 text-gray-600 hover:text-gray-800 transition duration-200 text-sm font-medium"
            >
                <ArrowLeftIcon className="w-4 h-4" />
                Back to Store
            </Link>
          </div>
        </nav>

        {/* Content Area */}
        <div className="flex-grow p-6 bg-white rounded-xl shadow-lg border border-gray-100">
          {/* Outlet Renders nested routes (AddProduct/ManageProducts) */}
          <Outlet />
        </div>
      </div>
    </div>
  );
};

export default Admin;