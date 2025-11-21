import { useEffect, useState, useCallback } from "react";
import api from "../../axios";
import LoadingSpinner from "../components/LoadingSpinner";
import { TrashIcon, CheckCircleIcon, XCircleIcon, ExclamationTriangleIcon } from "@heroicons/react/24/outline";

const ManageUsers = ({ currentUser }) => { 
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [deleteUserId, setDeleteUserId] = useState(null);

  const fetchUsers = useCallback(async () => {
    try {
      setLoading(true);
      const response = await api.get("/admin/users");
      setUsers(response.data || []);
      setError(null);
    } catch (err) {
      console.error("Error fetching users:", err);
      setError("Failed to load users. Ensure you are an admin/owner and the API is running.");
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchUsers();
  }, [fetchUsers]);

  const isCurrentUserOwner = currentUser?.is_owner === true; 
  // Admin Check: User is admin but NOT owner
  const isCurrentUserAdminOnly = currentUser?.is_admin === true && !currentUser?.is_owner; 

  const handleToggleAdmin = useCallback(async (userId) => {
    if (isSubmitting) return;

    const user = users.find(u => u.id === userId);

    // Prevent regular admins from modifying other admins or owner
    if (isCurrentUserAdminOnly && (user.is_owner || user.is_admin)) {
        alert("As an Admin, you can only modify normal users.");
        return;
    }
    
    if (user && window.confirm(`Are you sure you want to ${user.is_admin ? 'revoke' : 'grant'} admin privileges for ${user.name}?`)) {
      setIsSubmitting(true);
      try {
        await api.put(`/admin/users/${userId}/toggle-admin`);
        setUsers(prevUsers => prevUsers.map(u => 
          u.id === userId ? { ...u, is_admin: !u.is_admin } : u
        ));
      } catch (err) {
        console.error("Error toggling admin status:", err);
        alert(err.response?.data?.message || "Failed to toggle admin status.");
      } finally {
        setIsSubmitting(false);
      }
    }
  }, [isSubmitting, users, isCurrentUserAdminOnly]);

  /**
   * Handle the final deletion of a user after confirmation.
   */
  const handleDeleteUser = useCallback(async () => {
    if (!deleteUserId || isSubmitting) return;

    const user = users.find(u => u.id === deleteUserId);
    
    // Prevent regular admins from deleting other admins or owner
    if (isCurrentUserAdminOnly && (user.is_owner || user.is_admin)) {
        alert("As an Admin, you can only delete normal users.");
        setDeleteUserId(null); 
        return;
    }

    setIsSubmitting(true);
    try {
      await api.delete(`/admin/users/${deleteUserId}`);
      setUsers(prevUsers => prevUsers.filter(u => u.id !== deleteUserId));
      setDeleteUserId(null); // Close modal

    } catch (err) {
      console.error("Error deleting user:", err);
      alert(err.response?.data?.message || "Failed to delete user.");
    } finally {
      setIsSubmitting(false);
    }
  }, [deleteUserId, isSubmitting, users, isCurrentUserAdminOnly]);

  if (loading) {
    return <LoadingSpinner />;
  }

  return (
    <div className="p-4 sm:p-6 lg:p-8 bg-gray-50 rounded-xl min-h-[60vh]">
      {error && <p className="text-red-500 mb-4">{error}</p>}

      {!error && (
        <div className="overflow-x-auto border rounded-lg shadow-md">
          <table className="min-w-full divide-y divide-gray-200">
            <thead className="bg-gray-100">
              <tr>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider w-1/4">Name</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider w-1/4 hidden sm:table-cell">Email</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider w-1/6">Role</th>
                <th className="relative px-6 py-3 w-1/3"><span className="sr-only">Actions</span></th>
              </tr>
            </thead>
            <tbody className="bg-white divide-y divide-gray-200">
              {users.map((user) => (
                <tr key={user.id} className="hover:bg-gray-50">
                  <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">{user.name}</td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500 hidden sm:table-cell">{user.email}</td>
                  
                  <td className="px-6 py-4 whitespace-nowrap text-sm font-semibold">
                    {user.is_owner ? (
                        <span className="px-2 inline-flex text-xs leading-5 font-semibold rounded-full bg-yellow-100 text-yellow-800">Owner</span>
                    ) : user.is_admin ? (
                        <span className="px-2 inline-flex text-xs leading-5 font-semibold rounded-full bg-blue-100 text-blue-800">Admin</span>
                    ) : (
                        <span className="px-2 inline-flex text-xs leading-5 font-semibold rounded-full bg-gray-100 text-gray-800">User</span>
                    )}
                  </td>

                  <td className="px-6 py-4 whitespace-nowrap text-right text-sm font-medium space-x-1 sm:space-x-2">
                    <button
                      onClick={() => handleToggleAdmin(user.id)}
                      className={`inline-flex items-center px-2 py-1 sm:px-3 sm:py-1 border border-transparent text-xs font-medium rounded-full shadow-sm text-white ${
                        user.is_admin ? 'bg-indigo-600 hover:bg-indigo-700' : 'bg-green-600 hover:bg-green-700'
                      } focus:outline-none transition disabled:opacity-50`}
                      disabled={isSubmitting || user.is_owner || (isCurrentUserAdminOnly && user.is_admin)} 
                      style={{ display: (isCurrentUserAdminOnly && (user.is_owner || user.is_admin)) ? 'none' : 'inline-flex'}}
                      title={user.is_admin ? 'Revoke Admin' : 'Grant Admin'}
                    >
                      {user.is_admin ? <XCircleIcon className="w-4 h-4 sm:mr-1"/> : <CheckCircleIcon className="w-4 h-4 sm:mr-1"/>}
                      <span className="hidden sm:inline">{user.is_admin ? 'Revoke Admin' : 'Grant Admin'}</span>
                    </button>
                    
                    <button
                      onClick={() => setDeleteUserId(user.id)}
                      className="inline-flex items-center px-2 py-1 sm:px-3 sm:py-1 border border-transparent text-xs font-medium rounded-full shadow-sm text-white bg-red-600 hover:bg-red-700 focus:outline-none transition disabled:opacity-50"
                      disabled={isSubmitting || user.is_owner || (isCurrentUserAdminOnly && user.is_admin)} 
                      style={{ display: (isCurrentUserAdminOnly && (user.is_owner || user.is_admin)) ? 'none' : 'inline-flex'}}
                      title="Delete User"
                    >
                      <TrashIcon className="w-4 h-4"/>
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      {/* ✅ FIX: Added The Deletion Confirmation Modal that was missing */}
      {deleteUserId && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex justify-center items-center z-50 p-4">
          <div className="bg-white p-6 rounded-xl shadow-2xl w-full max-w-md text-center">
            <div className="mx-auto flex items-center justify-center h-12 w-12 rounded-full bg-red-100 mb-4">
              <ExclamationTriangleIcon className="h-6 w-6 text-red-600" aria-hidden="true" />
            </div>
            <h3 className="text-lg leading-6 font-medium text-gray-900 mb-2">Delete User</h3>
            <p className="text-sm text-gray-500 mb-6">
              Are you sure you want to delete this user? This action cannot be undone.
            </p>
            <div className="flex justify-center gap-4">
              <button
                onClick={() => setDeleteUserId(null)}
                className="w-full inline-flex justify-center rounded-md border border-gray-300 shadow-sm px-4 py-2 bg-white text-base font-medium text-gray-700 hover:bg-gray-50 focus:outline-none sm:text-sm transition"
                disabled={isSubmitting}
              >
                Cancel
              </button>
              <button
                onClick={handleDeleteUser}
                className="w-full inline-flex justify-center rounded-md border border-transparent shadow-sm px-4 py-2 bg-red-600 text-base font-medium text-white hover:bg-red-700 focus:outline-none sm:text-sm transition disabled:opacity-70"
                disabled={isSubmitting}
              >
                {isSubmitting ? "Deleting..." : "Delete"}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default ManageUsers;