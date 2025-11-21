import { useParams } from "react-router-dom";
import { useEffect, useState } from "react";
import { mobilePlaceholder, watchPlaceholder } from "../services/products";
import { useCart } from "../context/CartContext";
import LoadingSpinner from "../components/LoadingSpinner";
import api from "../../axios";

function ProductDetails() {
  const { id } = useParams();
  const { addToCart } = useCart();

  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);

  // === Fetch Product Data by ID ===
  useEffect(() => {
    const fetchProduct = async () => {
      try {
        setLoading(true);
        // Fetch all products then find the one by ID
        const response = await api.get("/products?per_page=999");
        const allProducts = response.data.data || [];
        const foundProduct = allProducts.find(
          (item) => item.id === parseInt(id)
        );
        setProduct(foundProduct || null);
        console.log("Fetched product:", response.data);
      } catch (error) {
        console.error("Error loading product details:", error);
      } finally {
        setLoading(false);
      }
    };
    fetchProduct();
  }, [id]);

  // === Fallback Image Logic ===
  const getFallbackImage = (category) => {
    if (category === "watch") {
      const index = Math.floor(Math.random() * watchPlaceholder.length);
      return watchPlaceholder[index];
    }
    if (category === "mobile") {
      const index = Math.floor(Math.random() * mobilePlaceholder.length);
      return mobilePlaceholder[index];
    }
    // Default fallback
    return "/placeholder.jpg";
  };

  // === Loading State ===
  if (loading) {
    return <LoadingSpinner />;
  }

  // === Not Found State ===
  if (!product) {
    return (
      <div className="text-center py-20">
        <h2 className="text-2xl font-semibold text-gray-700 mb-2">
          Product Not Found
        </h2>
        <p className="text-gray-500">It seems this product doesn’t exist.</p>
      </div>
    );
  }

  // === Destructure Product Data ===
  const { name, price, old_price, description, image_url, category } = product;
  const fallbackImage = getFallbackImage(category);

  return (
    <section className="container mx-auto p-6">
      <div className="flex flex-col lg:flex-row gap-10 bg-white shadow-lg rounded-xl p-6 transition-transform duration-300 hover:shadow-xl">
        
        {/* === Product Image === */}
        <div className="flex-1 flex justify-center items-center">
          <img
            src={image_url || fallbackImage}
            alt={name}
            className="w-full max-w-md rounded-lg shadow-md object-cover"
            onError={(e) => {
              e.target.onerror = null;
              e.target.src = fallbackImage;
            }}
          />
        </div>

        {/* === Product Details === */}
        <div className="flex-1 flex flex-col justify-center">
          <h1 className="text-3xl font-bold text-gray-900 mb-4">{name}</h1>
          <p className="text-gray-600 mb-6 leading-relaxed">{description}</p>

          {/* === Price Section === */}
          <div className="flex items-center gap-4 mb-6">
            {old_price && (
              <span className="text-gray-400 line-through text-lg">
                ${old_price}
              </span>
            )}
            <span className="text-2xl font-bold text-green-600">${price}</span>
          </div>

          {/* === Action Buttons === */}
          <div className="flex flex-wrap gap-4">
            <button
              onClick={() =>
                addToCart({
                  id,
                  name,
                  price,
                  imageUrl: image_url || fallbackImage,
                  category,
                })
              }
              className="bg-black text-white px-6 py-3 rounded-lg font-semibold hover:bg-gray-800 transition-colors duration-300"
            >
              Add to Cart
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}

export default ProductDetails;
