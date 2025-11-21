import { useEffect, useState } from 'react';
import Footer from './components/Footer';
import Header from './components/Header';
import Home from './pages/Home';
import Blogs from './pages/Blogs';
import About from './pages/About';
import Contact from './pages/Contact';
import Login from './pages/Login';
import Register from './pages/Register';
import Profile from './pages/Profile';
import Shop from './pages/Shop';
import ProductDetails from './pages/ProductDetails';
import Cart from './pages/Cart';
import Checkout from './pages/Checkout';
import api from '../axios';
import { BrowserRouter as Router, Routes, Route, useLocation } from 'react-router-dom';
import { AnimatePresence } from "framer-motion";
import PageTransition from './components/PageTransition';

// Placeholder images
import mobile1 from "./assets/mobile-.png";
import mobile2 from "./assets/mobile2-.png";
import mobile3 from "./assets/mobile3-.png";
import watch1 from "./assets/watch-.png";
import watch2 from "./assets/watch2-.png";
import watch3 from "./assets/watch3-.png";
import Success from './pages/Success';
import Orders from './pages/Orders';

// Admin Imports
import Admin from './pages/Admin';
import ManageProducts from './pages/ManageProducts';
import AddProduct from './pages/AddProduct';
import ManageUsers from './pages/ManageUsers';

// Import the Admin Route Guard
import AdminRoute from './components/AdminRoute';


// Subcomponent to handle page transitions safely inside Router
function AnimatedRoutes({ products, loading, cart, setCart, user, setUser, fetchUserAndCart }) {
  const location = useLocation();

  const mobilePlaceholder = [mobile1, mobile2, mobile3];
  const watchPlaceholder = [watch1, watch2, watch3];

  const mobileProducts = products.filter((p) => p.category === 'mobile');
  const watchProducts = products.filter((p) => p.category === 'watch');

  return (
    <AnimatePresence mode="wait">
      <Routes location={location} key={location.pathname}>
        {/* Public Routes */}
        <Route
          path="/"
          element={
            <PageTransition>
              <Home loading={loading} mobileProducts={mobileProducts} watchProducts={watchProducts} />
            </PageTransition>
          }
        />
        <Route
          path="/shop"
          element={
            <PageTransition>
              <Shop
                products={products}
                loading={loading}
                watchPlaceholder={watchPlaceholder}
                mobilePlaceholder={mobilePlaceholder}
                cart={cart}
                setCart={setCart}
              />
            </PageTransition>
          }
        />
        <Route
          path="/product/:id"
          element={
            <PageTransition>
              <ProductDetails products={products} />
            </PageTransition>
          }
        />
        <Route
          path="/cart"
          element={
            <PageTransition>
              <Cart cart={cart} setCart={setCart} />
            </PageTransition>
          }
        />
        <Route
          path="/about"
          element={
            <PageTransition>
              <About />
            </PageTransition>
          }
        />
        <Route
          path="/checkout"
          element={
            <PageTransition>
              <Checkout />
            </PageTransition>
          }
        />
        <Route
          path="/blogs"
          element={
            <PageTransition>
              <Blogs />
            </PageTransition>
          }
        />
        <Route
          path="/contact"
          element={
            <PageTransition>
              <Contact />
            </PageTransition>
          }
        />
        
        {/* Auth Routes */}
        <Route
          path="/login"
          element={
            <PageTransition>
              <Login setUser={setUser} fetchUserAndCart={fetchUserAndCart} />
            </PageTransition>
          }
        />
        <Route
          path="/register"
          element={
            <PageTransition>
              <Register setUser={setUser} fetchUserAndCart={fetchUserAndCart} />
            </PageTransition>
          }
        />
        
        {/* Authenticated User Routes */}
        <Route
          path="/profile"
          element={
            <PageTransition>
              <Profile user={user} />
            </PageTransition>
          }
        />
        <Route
          path="/success"
          element={
            <PageTransition>
              <Success />
            </PageTransition>
          }
        />
        <Route
          path="/orders"
          element={
            <PageTransition>
              <Orders />
            </PageTransition>
          }
        />

        {/* --- ADMIN PROTECTED ROUTES ---
          The <AdminRoute> component acts as a guard.
          It checks if 'user.is_admin' is true.
          If not, it redirects the user to the homepage.
        */}
        <Route element={<AdminRoute user={user} loading={loading} />}>
          <Route 
            path="/admin" 
            element={
              <PageTransition>
                <Admin />
              </PageTransition>
            }
          >
            {/* Child routes render inside <Admin>'s <Outlet /> */}
            <Route index element={<ManageProducts />} /> 
            <Route path="products/manage" element={<ManageProducts />} />
            <Route path="products/add" element={<AddProduct />} />
            <Route path="users/manage" element={<ManageUsers />} />
          </Route>
        </Route>


        {/* 404 Not Found Route */}
        <Route
          path="*"
          element={
            <PageTransition>
              <h1 className="text-3xl font-bold text-center mt-20">
                404 - Page Not Found
              </h1>
            </PageTransition>
          }
        />
      </Routes>
    </AnimatePresence>
  );
}

function App() {
  const [products, setProducts] = useState([]);
  const [cart, setCart] = useState([]);
  const [loading, setLoading] = useState(true);
  const [user, setUser] = useState(null);

  // Fetch products
  useEffect(() => {
    const fetchProducts = async () => {
      try {
        const response = await api.get('/products');
        setProducts(response.data.data || response.data);
      } catch (error) {
        console.error('Error fetching products:', error);
      } finally {
        setLoading(false);
      }
    };
    fetchProducts();
  }, []);

  // Fetch user + cart on start
  useEffect(() => {
    const token = localStorage.getItem('auth_token');
    if (token) fetchUserAndCart(token);
    else loadCartFromLocal();
  }, []);

  const fetchUserAndCart = async (token) => {
    try {
      const userResponse = await api.get('/user', {
        headers: { Authorization: `Bearer ${token}` },
      });
      setUser(userResponse.data);

      const cartResponse = await api.get('/cart', {
        headers: { Authorization: `Bearer ${token}` },
      });
      setCart(cartResponse.data || []);
    } catch (error) {
      console.error('Error loading user/cart:', error);
      loadCartFromLocal();
    }
  };

  const loadCartFromLocal = () => {
    const localCart = JSON.parse(localStorage.getItem('cart') || '[]');
    setCart(localCart);
  };

  const saveCart = async (newCart) => {
    setCart(newCart);
    const token = localStorage.getItem('auth_token');

    if (token && user) {
      try {
        await api.post('/cart/sync', { items: newCart }, {
          headers: { Authorization: `Bearer ${token}` },
        });
      } catch (error) {
        console.error('Error syncing cart:', error);
      }
    } else {
      localStorage.setItem('cart', JSON.stringify(newCart));
    }
  };

  return (
    <Router>
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 pb-8">
        <Header products={products} cart={cart} user={user} />
        <AnimatedRoutes
          products={products}
          loading={loading}
          cart={cart}
          setCart={saveCart}
          user={user}
          setUser={setUser}
          fetchUserAndCart={fetchUserAndCart}
        />
        <Footer />
      </div>
    </Router>
  );
}

export default App;