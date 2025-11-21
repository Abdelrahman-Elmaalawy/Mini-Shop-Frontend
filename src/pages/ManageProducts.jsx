import { useEffect, useState, useCallback } from "react";
import api from "../../axios";
import LoadingSpinner from "../components/LoadingSpinner";
import { TrashIcon, PencilSquareIcon, CubeIcon } from "@heroicons/react/24/outline";

const ManageProducts = () => {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [editingProduct, setEditingProduct] = useState(null); 
  const [deleteId, setDeleteId] = useState(null);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const fetchProducts = useCallback(async () => {
    try {
      setLoading(true);
      const response = await api.get("/products?per_page=999");
      setProducts(response.data.data || []);
      setError(null);
    } catch (err) {
      console.error("Error fetching products:", err);
      setError("Failed to load products. Check API status.");
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchProducts();
  }, [fetchProducts]);

  const handleDelete = useCallback(async () => {
    if (!deleteId) return;
    setIsSubmitting(true);
    try {
      await api.delete(`/admin/products/${deleteId}`);
      setProducts((prev) => prev.filter((p) => p.id !== deleteId));
      setDeleteId(null); 
    } catch (err) {
      console.error("Error deleting product:", err);
      alert("Failed to delete product. Check console for details.");
    } finally {
      setIsSubmitting(false);
    }
  }, [deleteId, fetchProducts]);

  const EditModal = ({ product, onClose }) => {
    const [formData, setFormData] = useState({
        name: product.name,
        description: product.description,
        price: product.price,
        image_url: product.image_url,
        stock: product.stock,
        category: product.category,
    });
    const [editError, setEditError] = useState(null);
    const [editLoading, setEditLoading] = useState(false);

    const handleChange = (e) => {
        const { name, value, type } = e.target;
        setFormData((prev) => ({
            ...prev,
            [name]: type === 'number' ? Number(value) : value,
        }));
    };

    const handleUpdate = async (e) => {
        e.preventDefault();
        setEditLoading(true);
        setEditError(null);

        try {
            await api.put(`/admin/products/${product.id}`, formData);
            onClose(); 
            fetchProducts();         
        } catch (err) {
            console.error("Error updating product:", err);
            setEditError("Failed to update product. Check console.");
        } finally {
            setEditLoading(false);
        }
    };

    return (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex justify-center items-center z-50 p-4">
            <div className="bg-white p-6 md:p-8 rounded-xl shadow-2xl w-full max-w-lg max-h-[90vh] overflow-y-auto">
                <h3 className="text-2xl font-bold mb-6 text-center">Edit Product</h3>
                {editError && <p className="text-red-500 mb-4 text-sm font-medium">{editError}</p>}
                <form onSubmit={handleUpdate} className="space-y-4">
                    <div>
                        <label className="block text-sm font-medium text-gray-700">Name</label>
                        <input type="text" name="name" value={formData.name} onChange={handleChange} required className="w-full border rounded-lg px-3 py-2 mt-1" />
                    </div>
                    <div className="flex gap-4">
                        <div className="flex-1">
                            <label className="block text-sm font-medium text-gray-700">Price ($)</label>
                            <input type="number" name="price" value={formData.price} onChange={handleChange} required min="0.01" step="0.01" className="w-full border rounded-lg px-3 py-2 mt-1" />
                        </div>
                        <div className="flex-1">
                            <label className="block text-sm font-medium text-gray-700">Stock</label>
                            <input type="number" name="stock" value={formData.stock} onChange={handleChange} required min="0" className="w-full border rounded-lg px-3 py-2 mt-1" />
                        </div>
                    </div>
                    <div>
                        <label className="block text-sm font-medium text-gray-700">Category</label>
                        <select name="category" value={formData.category} onChange={handleChange} required className="w-full border rounded-lg px-3 py-2 mt-1">
                            <option value="mobile">Mobile</option>
                            <option value="watch">Watch</option>
                        </select>
                    </div>
                    <div>
                        <label className="block text-sm font-medium text-gray-700">Image URL</label>
                        <input type="url" name="image_url" value={formData.image_url || ''} onChange={handleChange} className="w-full border rounded-lg px-3 py-2 mt-1" />
                    </div>
                    <div>
                        <label className="block text-sm font-medium text-gray-700">Description</label>
                        <textarea name="description" value={formData.description || ''} onChange={handleChange} rows="3" className="w-full border rounded-lg px-3 py-2 mt-1" />
                    </div>
                    <div className="flex justify-end gap-4 pt-4">
                        <button type="button" onClick={onClose} className="px-5 py-2 border rounded-lg text-gray-700 hover:bg-gray-100" disabled={editLoading}>Cancel</button>
                        <button type="submit" className="px-5 py-2 bg-black text-white rounded-lg hover:bg-gray-800 disabled:opacity-70" disabled={editLoading}>{editLoading ? "Updating..." : "Save Changes"}</button>
                    </div>
                </form>
            </div>
        </div>
    );
  };
  
  if (loading) return <LoadingSpinner />;
  if (error) return <div className="text-center py-10"><p className="text-red-500">{error}</p><button onClick={fetchProducts} className="mt-4 px-4 py-2 bg-gray-200 rounded">Retry</button></div>;

  return (
    <div className="max-w-4xl mx-auto py-6 md:py-10">
      <h1 className="text-2xl md:text-3xl font-bold mb-6 md:mb-8 flex items-center gap-3">
        <CubeIcon className="w-7 h-7 md:w-8 md:h-8 text-gray-800" />
        Manage Products ({products.length})
      </h1>

      {/* ✅ Responsive Header: Hidden on Mobile */}
      <div className="hidden md:grid grid-cols-12 gap-4 text-xs font-semibold uppercase text-gray-500 border-b pb-3 mb-4">
        <div className="col-span-1">ID</div>
        <div className="col-span-4">Name</div>
        <div className="col-span-2">Price</div>
        <div className="col-span-2">Stock</div>
        <div className="col-span-1">Cat.</div>
        <div className="col-span-2 text-right">Actions</div>
      </div>

      {/* Product List */}
      {products.length === 0 ? (
        <p className="text-center text-gray-500 py-10">No products found.</p>
      ) : (
        <div className="space-y-4">
          {products.map((product) => (
            <div
              key={product.id}
              // ✅ FIX: Use Flex-col for mobile (Stacking), Grid for Desktop (Row)
              className="flex flex-col md:grid md:grid-cols-12 gap-4 items-center bg-white p-4 rounded-xl shadow-sm border border-gray-100 hover:shadow-md transition duration-200 relative"
            >
              {/* ID (Visible on Desktop, Small absolute on mobile) */}
              <div className="md:col-span-1 text-sm font-mono text-gray-400 absolute top-2 right-2 md:static">
                #{product.id}
              </div>

              {/* Name & Image */}
              <div className="w-full md:col-span-4 flex flex-col md:flex-row items-center md:items-start gap-3 text-center md:text-left">
                <img
                  src={product.image_url}
                  className="w-20 h-20 md:w-10 md:h-10 object-contain rounded bg-gray-50"
                  onError={(e) => { e.target.onerror = null; e.target.src = "https://via.placeholder.com/150"; }}
                />
                <p className="font-medium text-gray-800 truncate w-full">
                  {product.name}
                </p>
              </div>

              {/* Mobile Wrapper for Details */}
              <div className="w-full flex justify-between md:contents mt-2 md:mt-0 border-t md:border-0 pt-2 md:pt-0">
                 {/* Price */}
                 <div className="md:col-span-2 text-gray-700 font-medium flex flex-col md:block items-center">
                    <span className="text-xs text-gray-400 md:hidden uppercase">Price</span>
                    ${Number(product.price).toFixed(2)}
                 </div>

                 {/* Stock */}
                 <div className={`md:col-span-2 font-medium flex flex-col md:block items-center ${product.stock > 0 ? "text-green-600" : "text-red-600"}`}>
                    <span className="text-xs text-gray-400 md:hidden uppercase">Stock</span>
                    {product.stock}
                 </div>
                 
                 {/* Category */}
                 <div className="md:col-span-1 text-xs font-semibold uppercase text-indigo-600 flex flex-col md:block items-center justify-center">
                    <span className="text-xs text-gray-400 md:hidden mb-1">Cat</span>
                    <span className="bg-indigo-50 px-2 py-1 rounded md:bg-transparent md:p-0">{product.category}</span>
                 </div>
              </div>

              {/* Actions */}
              <div className="w-full md:col-span-2 flex justify-center md:justify-end gap-4 md:gap-2 mt-3 md:mt-0 border-t md:border-0 pt-3 md:pt-0">
                <button
                  onClick={() => setEditingProduct(product)}
                  className="flex items-center gap-1 px-3 py-1 md:p-2 text-indigo-600 bg-indigo-50 md:bg-transparent rounded-lg hover:bg-indigo-100 transition"
                >
                  <PencilSquareIcon className="w-5 h-5" />
                  <span className="md:hidden text-sm font-medium">Edit</span>
                </button>
                <button
                  onClick={() => setDeleteId(product.id)}
                  className="flex items-center gap-1 px-3 py-1 md:p-2 text-red-600 bg-red-50 md:bg-transparent rounded-lg hover:bg-red-100 transition"
                >
                  <TrashIcon className="w-5 h-5" />
                  <span className="md:hidden text-sm font-medium">Delete</span>
                </button>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Modals logic same as before... */}
      {editingProduct && (
        <EditModal product={editingProduct} onClose={() => { setEditingProduct(null); fetchProducts(); }} />
      )}

      {deleteId && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex justify-center items-center z-50 p-4">
          <div className="bg-white p-8 rounded-xl shadow-2xl w-full max-w-sm text-center">
            <h3 className="text-xl font-bold mb-4">Confirm Deletion</h3>
            <p className="mb-6 text-gray-600">Are you sure you want to delete this product?</p>
            <div className="flex justify-center gap-4">
              <button onClick={() => setDeleteId(null)} className="px-5 py-2 border rounded-lg" disabled={isSubmitting}>Cancel</button>
              <button onClick={handleDelete} className="px-5 py-2 bg-red-500 text-white rounded-lg hover:bg-red-600" disabled={isSubmitting}>{isSubmitting ? "Deleting..." : "Delete"}</button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default ManageProducts;