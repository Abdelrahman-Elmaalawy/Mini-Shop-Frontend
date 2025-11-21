import { Link } from "react-router-dom";
import { useState, useMemo, useCallback } from "react";
import { useCart } from "../context/CartContext";
import { mobilePlaceholder, watchPlaceholder } from "../services/products";

const ProductCard = ({ id, name, price, imageUrl, description, category }) => {
  const { addToCart } = useCart();
  const [loading, setLoading] = useState(true);

  const fallbackImage = useMemo(() => {
    const placeholders =
      category === "watch"
        ? watchPlaceholder
        : category === "mobile"
        ? mobilePlaceholder
        : [];
    return placeholders[Math.floor(Math.random() * placeholders.length)];
  }, [category]);

  const handleAddToCart = useCallback(() => {
    addToCart({ id, name, price, imageUrl, category });
  }, [id, name, price, imageUrl, category, addToCart]);

  return (
    <div className="flex flex-col h-full bg-white rounded-xl shadow-md overflow-hidden transition-transform duration-300 hover:scale-[1.03]">
      <div className="relative w-full h-52 bg-gray-100 flex justify-center items-center">
        {loading && (
          <div className="absolute inset-0 bg-gradient-to-r from-gray-100 via-gray-200 to-gray-100 animate-pulse rounded-xl" />
        )}
        <img
          src={imageUrl || fallbackImage}
          alt={name}
          loading="lazy"
          className={`w-full h-full object-contain transition-opacity duration-500 ${
            loading ? "opacity-0" : "opacity-100"
          }`}
          onLoad={() => setLoading(false)}
          onError={(e) => {
            e.target.onerror = null;
            e.target.src = fallbackImage;
          }}
        />
      </div>

      <div className="p-4 flex flex-col flex-grow justify-between">
        <div>
          <h3 className="text-lg font-semibold text-gray-800 line-clamp-2 min-h-[48px]">
            {name}
          </h3>
          <p className="text-sm text-gray-600 mt-1 font-medium">${price}</p>
          {description && (
            <p className="text-xs text-gray-400 mt-2 line-clamp-2">
              {description}
            </p>
          )}
        </div>

        <div className="flex gap-2 mt-5">
          <button
            onClick={handleAddToCart}
            className="flex-1 px-2 bg-black text-white py-2 rounded-lg font-medium hover:bg-gray-800 active:scale-95 transition"
          >
            Add to Cart
          </button>
          <Link
            to={`/product/${id}`}
            className="flex-1 border border-gray-400 py-2 rounded-lg text-center font-medium hover:bg-gray-100 active:scale-95 transition"
          >
            View Details
          </Link>
        </div>
      </div>
    </div>
  );
};

export default ProductCard;
