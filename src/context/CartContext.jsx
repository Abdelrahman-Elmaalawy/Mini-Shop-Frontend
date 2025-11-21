import { createContext, useContext, useState, useEffect, useCallback, useMemo } from "react";
import api from "../../axios";

const CartContext = createContext();

export const useCart = () => useContext(CartContext);

export const CartProvider = ({ children }) => {
  /** Load cart from localStorage at startup */
  const [cart, setCart] = useState(() => {
    try {
      const stored = localStorage.getItem("cart");
      return stored ? JSON.parse(stored) : [];
    } catch {
      return [];
    }
  });

  /** Memoized auth token to avoid unnecessary re-renders */
  const token = useMemo(() => localStorage.getItem("auth_token"), []);

  /** Persist cart to localStorage whenever it changes */
  useEffect(() => {
    localStorage.setItem("cart", JSON.stringify(cart));
  }, [cart]);

  /** Transform server response to local structure */
  const mapServerCartToLocal = useCallback((items) => {
    return items.map((i) => ({
      id: i.product.id,
      name: i.product.name,
      price: i.product.price,
      imageUrl: i.product.image_url || i.product.image || "",
      category: i.product.category || "",
      quantity: i.quantity,
    }));
  }, []);

  /** Fetch the user's cart from backend */
  const fetchServerCart = useCallback(async () => {
    if (!token) return;
    try {
      const { data } = await api.get("/cart");
      const normalized = mapServerCartToLocal(data);
      setCart(normalized);
      localStorage.setItem("cart", JSON.stringify(normalized));
      console.log("✅ Cart fetched successfully");
    } catch (err) {
      console.error("❌ Could not fetch cart:", err);
    }
  }, [token, mapServerCartToLocal]);

  /** Clear cart locally and in storage */
  const clearCart = useCallback(() => {
    setCart([]);
    localStorage.removeItem("cart");
    console.log("🧹 Cart cleared");
  }, []);

  /** Sync local cart with server (on login or mount) */
  useEffect(() => {
    if (!token) return;

    const syncCart = async () => {
      try {
        const localCart = JSON.parse(localStorage.getItem("cart") || "[]");

        if (localCart.length > 0) {
          const payload = localCart.map((item) => ({
            product_id: item.id,
            quantity: item.quantity ?? 1,
          }));

          await api.post("/cart/sync", { items: payload });
          console.log("🛠️ Cart synced with server");
        }

        await fetchServerCart(); // always refresh after sync
      } catch (err) {
        console.error("❌ Cart sync failed:", err);
      }
    };

    syncCart();
  }, [token, fetchServerCart]);

  /** Add new product to cart */
  const addToCart = useCallback(
    async (product) => {
      setCart((prev) => {
        const found = prev.find((i) => i.id === product.id);
        if (found) {
          return prev.map((i) =>
            i.id === product.id
              ? { ...i, quantity: i.quantity + 1 }
              : i
          );
        }
        return [...prev, { ...product, quantity: 1 }];
      });

      if (token) {
        try {
          await api.post("/cart", {
            product_id: product.id,
            quantity: 1,
          });
          console.log("🛒 Item added to server cart");
        } catch (err) {
          console.error("❌ Failed to add to server cart:", err);
        }
      }
    },
    [token]
  );

  /** Remove item from cart */
  const removeFromCart = useCallback(
    async (id) => {
      setCart((prev) => prev.filter((i) => i.id !== id));

      if (token) {
        try {
          await api.delete(`/cart/${id}`);
          console.log("🗑️ Item removed from server cart");
        } catch (err) {
          console.error("❌ Failed to remove from server:", err);
        }
      }
    },
    [token]
  );

  /** Update product quantity */
  const updateQuantity = useCallback(
    async (id, amount) => {
      const safeAmount = Math.max(1, amount);

      setCart((prev) =>
        prev.map((i) =>
          i.id === id ? { ...i, quantity: safeAmount } : i
        )
      );

      if (token) {
        try {
          await api.post("/cart", {
            product_id: id,
            quantity: safeAmount,
          });
        } catch (err) {
          console.error("❌ Failed to update quantity:", err);
        }
      }
    },
    [token]
  );

  /** Calculate total price efficiently */
  const getTotal = useCallback(
    () =>
      cart.reduce((sum, i) => sum + i.price * i.quantity, 0),
    [cart]
  );

  /** Context value memoized to avoid unnecessary renders */
  const value = useMemo(
    () => ({
      cart,
      addToCart,
      removeFromCart,
      updateQuantity,
      getTotal,
      fetchServerCart,
      clearCart,
    }),
    [cart, addToCart, removeFromCart, updateQuantity, getTotal, fetchServerCart, clearCart]
  );

  return (
    <CartContext.Provider value={value}>
      {children}
    </CartContext.Provider>
  );
};
