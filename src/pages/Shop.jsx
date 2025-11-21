import { useEffect, useState, useMemo, useCallback } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import { getProducts } from "../services/products";
import ProductCard from "../components/ProductCard";
import LoadingSpinner from "../components/LoadingSpinner";
import { watchPlaceholder, mobilePlaceholder } from "../services/products";

const Shop = () => {
  // === State Management ===
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [currentPage, setCurrentPage] = useState(1);
  const [lastPage, setLastPage] = useState(1);

  // === Router Hooks ===
  const location = useLocation();
  const navigate = useNavigate();

  // === Extract Category Parameter ===
  const category = useMemo(() => {
    const params = new URLSearchParams(location.search);
    return params.get("category");
  }, [location.search]);

  // === Fetch Products ===
  const fetchProducts = useCallback(async () => {
    try {
      setLoading(true);
      const response = await getProducts(currentPage, category);
      setProducts(response.data.data || []);
      setLastPage(response.data.last_page || 1);
    } catch (error) {
      console.error("Error fetching products:", error);
    } finally {
      setLoading(false);
    }
  }, [currentPage, category]);

  useEffect(() => {
    fetchProducts();
  }, [fetchProducts]);

  // === Dynamic Page Title ===
  const pageTitle = useMemo(() => {
    switch (category) {
      case "mobile":
        return "Mobile Phones";
      case "watch":
        return "Smart Watches";
      default:
        return "All Products";
    }
  }, [category]);

  // === Category Change Handler ===
  const handleCategoryChange = useCallback(
    (e) => {
      const newCategory = e.target.value;
      setCurrentPage(1);
      if (newCategory) navigate(`?category=${newCategory}`);
      else navigate("");
    },
    [navigate]
  );

  // === Pagination Handlers ===
  const handlePrevPage = useCallback(() => {
    setCurrentPage((prev) => Math.max(prev - 1, 1));
  }, []);

  const handleNextPage = useCallback(() => {
    setCurrentPage((prev) => Math.min(prev + 1, lastPage));
  }, [lastPage]);

  // === Render ===
  return (
    <div className="container mx-auto py-10 px-4">
      {/* === Header & Filter === */}
      <div className="flex flex-col sm:flex-row justify-between items-center mb-8 gap-4">
        <h2 className="text-3xl font-extrabold tracking-tight text-gray-800">
          {pageTitle}
        </h2>

        <select
          value={category || ""}
          onChange={handleCategoryChange}
          className="border border-gray-400 outline-none px-3 py-2 rounded-md text-gray-700 hover:border-gray-500 focus:ring-2 focus:ring-gray-300 transition"
        >
          <option value="">All Products</option>
          <option value="mobile">Mobile Phones</option>
          <option value="watch">Watches</option>
        </select>
      </div>

      {/* === Loading State === */}
      {loading ? (
        <div className="flex justify-center items-center min-h-[50vh]">
          <LoadingSpinner />
        </div>
      ) : products.length === 0 ? (
        <p className="text-center text-gray-600 py-12 text-lg font-medium">
          No products available at the moment.
        </p>
      ) : (
        <>
          {/* === Product Grid === */}
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6 animate-fadeIn">
            {products.map((product) => (
              <ProductCard
                key={product.id}
                id={product.id}
                name={product.name}
                price={product.price}
                imageUrl={product.image_url}
                description={product.description}
                category={product.category}
                watchPlaceholder={watchPlaceholder}
                mobilePlaceholder={mobilePlaceholder}
              />
            ))}
          </div>

          {/* === Pagination === */}
          <div className="flex justify-center items-center mt-10 gap-4">
            <button
              disabled={currentPage === 1}
              onClick={handlePrevPage}
              className="px-5 py-2 border border-gray-300 rounded-md hover:bg-gray-100 disabled:opacity-50 disabled:cursor-not-allowed transition font-medium"
            >
              Prev
            </button>

            <span className="text-sm font-semibold text-gray-700">
              Page {currentPage} / {lastPage}
            </span>

            <button
              disabled={currentPage === lastPage}
              onClick={handleNextPage}
              className="px-5 py-2 border border-gray-300 rounded-md hover:bg-gray-100 disabled:opacity-50 disabled:cursor-not-allowed transition font-medium"
            >
              Next
            </button>
          </div>
        </>
      )}
    </div>
  );
};

export default Shop;
