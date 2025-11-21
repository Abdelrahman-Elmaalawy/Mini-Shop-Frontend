import { useState, useEffect, useMemo, useCallback, useRef } from "react";
import { Link, useNavigate } from "react-router-dom";
import {
  Bars3Icon,
  ShoppingCartIcon,
  MagnifyingGlassIcon,
  UserCircleIcon,
  ArrowRightOnRectangleIcon,
  Cog6ToothIcon,
} from "@heroicons/react/24/solid";
import { useCart } from "../context/CartContext";
import api from "../../axios";

const Header = ({ products = [], user }) => {
  const [isOpen, setIsOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [searchTerm, setSearchTerm] = useState("");
  const [filteredProducts, setFilteredProducts] = useState([]);
  const [userMenu, setUserMenu] = useState(false);
  
  const userMenuRef = useRef(null);
  const searchRef = useRef(null);

  const { cart, clearCart } = useCart();
  const navigate = useNavigate();

  // Click-away logic
  useEffect(() => {
    const handler = (event) => {
      if (userMenuRef.current && !userMenuRef.current.contains(event.target)) {
        setUserMenu(false);
      }
      if (searchRef.current && !searchRef.current.contains(event.target)) {
        setSearchOpen(false);
        setSearchTerm("");
        setFilteredProducts([]);
      }
    };

    document.addEventListener("mousedown", handler);
    return () => {
      document.removeEventListener("mousedown", handler);
    };
  }, []);

  // Logout handler
  const handleLogout = useCallback(() => {
    api.post("/logout").catch((err) => console.error("Logout failed:", err));
    localStorage.removeItem("auth_token");
    localStorage.removeItem("user");
    clearCart();
    navigate("/login");
    window.location.reload();
  }, [clearCart, navigate]);

  const toggleMenu = useCallback(() => setIsOpen((prev) => !prev), []);
  
  const toggleSearch = useCallback(() => {
    setSearchOpen((prev) => !prev);
    setSearchTerm("");
    setFilteredProducts([]);
    setIsOpen(false);
  }, []);
  
  const toggleUserMenu = useCallback(() => {
    setUserMenu((prev) => !prev);
    setIsOpen(false); 
  }, []);

  const handleSearchChange = useCallback(
    (e) => {
      const value = e.target.value;
      setSearchTerm(value);
      if (!value.trim()) return setFilteredProducts([]);
      const results = products.filter((p) =>
        p.name.toLowerCase().includes(value.toLowerCase())
      );
      setFilteredProducts(results);
    },
    [products]
  );

  // ✅ FIX: Changed from function to a computed boolean variable
  // Check if user exists AND is either admin or owner
  const isOwnerOrAdmin = user && (user.is_admin === true || user.is_owner === true);

  const navLinks = useMemo(
    () => [
      { to: "/", label: "Home" },
      { to: "/shop", label: "Shop" },
      { to: "/about", label: "About" },
      { to: "/blogs", label: "Blogs" },
      { to: "/contact", label: "Contact" },
    ],
    []
  );

  const AuthButton = useCallback(() => {
    if (user) {
      return (
        <div className="relative" ref={userMenuRef}> 
          <button
            onClick={toggleUserMenu}
            className="flex items-center gap-2 px-2 py-1 hover:bg-gray-100 rounded-full transition text-gray-600 hover:text-gray-900"
          >
            <UserCircleIcon className="h-7 w-7" />
            <span className="hidden lg:inline font-medium text-gray-700">
              {user.name || user.email}
            </span>
          </button>

          {userMenu && (
            <div className="absolute right-0 mt-3 w-48 bg-white border border-gray-200 rounded-lg shadow-xl z-30 divide-y divide-gray-100">
              <div className="py-1">
                <Link
                  to="/profile"
                  className="flex items-center px-4 py-2 text-sm text-gray-700 hover:bg-indigo-50 hover:text-indigo-600"
                  onClick={() => setUserMenu(false)}
                >
                  <UserCircleIcon className="h-4 w-4 mr-2" />
                  Profile
                </Link>

                {/* ✅ FIX: Use the boolean variable here */}
                {isOwnerOrAdmin && (
                  <Link
                    to="/admin"
                    className="flex items-center px-4 py-2 text-sm text-indigo-700 font-medium hover:bg-indigo-50"
                    onClick={() => setUserMenu(false)}
                  >
                    <Cog6ToothIcon className="h-4 w-4 mr-2" />
                    Admin Dashboard
                  </Link>
                )}
              </div>
              <div className="py-1">
                <button
                  onClick={handleLogout}
                  className="w-full flex items-center px-4 py-2 text-sm text-gray-700 hover:bg-indigo-50 hover:text-indigo-600"
                >
                  <ArrowRightOnRectangleIcon className="h-4 w-4 mr-2" />
                  Logout
                </button>
              </div>
            </div>
          )}
        </div>
      );
    }

    return (
      <Link
        to="/login"
        className="ml-2 bg-black text-white px-4 py-2 rounded-full text-sm font-semibold hover:bg-gray-800 transition"
      >
        LOGIN
      </Link>
    );
  }, [user, userMenu, toggleUserMenu, handleLogout, isOwnerOrAdmin]); // Add isOwnerOrAdmin dependency

  return (
    <header className="flex flex-col sm:flex-row sm:justify-between items-center py-6 sm:py-8 border-b border-gray-200 px-4 relative bg-white/80 backdrop-blur-md z-40">
      <div className="flex justify-between w-full sm:w-auto">
        <Link to="/" className="text-2xl font-bold uppercase tracking-widest">
          MiniStore
        </Link>

        {/* Mobile Icons Group (right) */}
        <div className="sm:hidden flex items-center gap-3">
            <button onClick={toggleSearch}>
                <MagnifyingGlassIcon className="h-6 w-6 text-gray-700" />
            </button>
            <Link to="/cart" className="relative">
                <ShoppingCartIcon className="h-6 w-6 text-gray-700" />
                {cart.length > 0 && (
                    <span className="absolute -top-2 -right-2 bg-red-500 text-white text-xs w-5 h-5 flex items-center justify-center rounded-full">
                        {cart.length}
                    </span>
                )}
            </Link>
            <AuthButton />
            <button onClick={toggleMenu}>
                <Bars3Icon className="h-7 w-7 text-gray-700" />
            </button>
        </div>
      </div>
      
      {/* Desktop Navigation */}
      <nav className="hidden sm:flex items-center gap-4 relative">
        {navLinks.map((link) => (
          <Link
            key={link.to}
            to={link.to}
            className="text-gray-600 hover:text-gray-900 transition-colors duration-200 px-2 py-1"
            onClick={() => setSearchOpen(false)}
          >
            {link.label}
          </Link>
        ))}

        <button
          onClick={toggleSearch}
          className="text-gray-600 hover:text-gray-900 px-2 py-1 hidden sm:block"
        >
          <MagnifyingGlassIcon className="h-6 w-6" />
        </button>

        {/* Cart */}
        <Link
          to="/cart"
          className="relative text-gray-600 hover:text-gray-900 transition px-2 py-1"
        >
          <ShoppingCartIcon className="h-6 w-6" />
          {cart.length > 0 && (
            <span className="absolute -top-1 left-5 bg-red-500 text-white text-xs font-bold w-4 h-4 flex items-center justify-center rounded-full">
              {cart.length}
            </span>
          )}
        </Link>

        <AuthButton />

      </nav>
      
      {/* Search dropdown */}
      {searchOpen && (
        <div ref={searchRef} className="absolute top-full right-0 mt-2 w-full sm:w-72 sm:right-0 bg-white border border-neutral-300 rounded-lg shadow-lg p-3 z-50">
          <input
            type="text"
            value={searchTerm}
            onChange={handleSearchChange}
            placeholder="Search products..."
            autoFocus
            className="w-full border border-neutral-300 px-4 py-3 rounded outline-none focus:ring-2 focus:ring-gray-500 transition"
          />
          {filteredProducts.length > 0 && (
            <div className="mt-2 max-h-64 overflow-y-auto bg-white rounded">
              {filteredProducts.map((product) => (
                <Link
                  key={product.id}
                  to={`/product/${product.id}`}
                  className="flex items-center px-3 py-2 text-sm hover:bg-indigo-50 rounded transition duration-150"
                  onClick={() => {
                    setSearchOpen(false);
                    setSearchTerm("");
                  }}
                >
                  {product.name}
                </Link>
              ))}
            </div>
          )}
          {searchTerm && filteredProducts.length === 0 && (
            <p className="mt-2 px-3 text-sm text-gray-500">No products found.</p>
          )}
        </div>
      )}

      {/* Mobile dropdown */}
      {isOpen && (
        <div className="absolute top-full right-0 mt-2 w-full bg-white rounded-md shadow-lg py-2 sm:hidden z-30">
          {navLinks.map((link) => (
            <Link
              key={link.to}
              to={link.to}
              className="block px-4 py-3 text-gray-800 hover:bg-indigo-50 transition-colors"
              onClick={() => setIsOpen(false)}
            >
              {link.label}
            </Link>
          ))}
        </div>
      )}
    </header>
  );
};

export default Header;