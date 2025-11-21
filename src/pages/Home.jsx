import { useMemo } from "react";
import { Link } from "react-router-dom";
import ProductSection from "../components/ProductSection";
import {
  TruckIcon,
  ShieldCheckIcon,
  TagIcon,
  LockClosedIcon,
} from "@heroicons/react/24/solid";
import LoadingSpinner from "../components/LoadingSpinner";
import { watchPlaceholder, mobilePlaceholder } from "../services/products";

const Home = ({ mobileProducts, watchProducts, loading }) => {
  // Memoized data for features (prevents unnecessary re-renders)
  const features = useMemo(
    () => [
      { icon: TruckIcon, text: "FREE DELIVERY" },
      { icon: ShieldCheckIcon, text: "QUALITY GUARANTEE" },
      { icon: TagIcon, text: "DAILY OFFERS" },
      { icon: LockClosedIcon, text: "100% SECURE PAYMENT" },
    ],
    []
  );

  // Memoized placeholders for stable fallback images
  const heroImage = useMemo(() => watchPlaceholder[0], []);
  const saleImage = useMemo(
    () => mobileProducts?.[4]?.image_url || mobilePlaceholder[0],
    [mobileProducts]
  );

  return (
    <>
      {/* === Hero Section === */}
      <section className="bg-white rounded-xl shadow-lg mt-8 overflow-hidden transition-all duration-500">
        <div className="relative flex flex-col lg:flex-row items-center justify-between p-8 sm:p-16">
          {/* Hero Text */}
          <div className="w-full lg:w-1/2 text-center lg:text-left">
            <h1 className="text-4xl sm:text-6xl font-extrabold leading-tight text-gray-800 mb-6">
              YOUR PRODUCTS
              <br />
              ARE GREAT
            </h1>
            <Link
              to="/shop"
              className="inline-block bg-black text-white px-6 py-3 rounded-full text-sm font-semibold hover:bg-gray-800 transition-colors duration-300"
            >
              SHOP PRODUCTS
            </Link>
          </div>

          {/* Hero Image */}
          <div className="w-full lg:w-1/2 flex justify-center mt-8 lg:mt-0">
            <img
              src={heroImage}
              alt="Smart Watch"
              className="w-4/5 h-auto rounded-xl object-contain"
              loading="lazy"
            />
          </div>
        </div>
      </section>

      {/* === Features Section === */}
      <section className="flex flex-col sm:flex-row justify-around items-center bg-white p-8 rounded-xl shadow-lg mt-8 gap-6 sm:gap-0 transition-all duration-500">
        {features.map(({ icon: Icon, text }, index) => (
          <div
            key={index}
            className="flex flex-col items-center text-center transition-transform duration-300 hover:scale-105"
          >
            <Icon className="w-8 h-8 text-gray-700 mb-2" />
            <p className="text-sm font-medium text-gray-700">{text}</p>
          </div>
        ))}
      </section>

      {/* === Product Sections === */}
      <section id="product" className="mt-8">
        {loading ? (
          <div className="flex justify-center items-center min-h-[300px]">
            <LoadingSpinner />
          </div>
        ) : (
          <>
            <ProductSection
              title="MOBILE PRODUCTS"
              id="mobile"
              products={mobileProducts}
              linkTo="/shop?category=mobile"
            />
            <ProductSection
              title="SMART WATCHES"
              id="watch"
              products={watchProducts}
              linkTo="/shop?category=watch"
            />
          </>
        )}
      </section>

      {/* === Sale Section === */}
      <section className="bg-black text-white rounded-xl shadow-lg mt-12 overflow-hidden transition-all duration-500">
        <div className="relative flex flex-col md:flex-row items-center justify-between p-8 sm:p-16">
          {/* Sale Text */}
          <div className="w-full md:w-1/2 text-center md:text-left mb-8 md:mb-0">
            <p className="text-sm uppercase tracking-widest text-gray-400">
              -10% OFF
            </p>
            <h2 className="text-4xl sm:text-5xl font-extrabold leading-tight mb-4">
              NEW YEAR SALE
            </h2>
            <Link
              to="/shop"
              className="text-sm underline hover:text-gray-300 transition-colors duration-200"
            >
              Shop Now
            </Link>
          </div>

          {/* Sale Image */}
          <div className="w-full md:w-1/2 flex justify-center md:justify-end">
            <img
              src={saleImage}
              alt="Phone on sale"
              className="w-4/5 h-auto rounded-xl object-contain"
              loading="lazy"
            />
          </div>
        </div>
      </section>
    </>
  );
};

export default Home;
