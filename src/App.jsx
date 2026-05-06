import { useEffect, useState } from "react";
import { fetchUsers } from "./services/api";
import UserCard from "./components/UserCard";
import Loader from "./components/Loader";

export default function App() {
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const loadUsers = async () => {
    try {
      setLoading(true);
      setError("");

      const res = await fetchUsers();
      setUsers(res?.data?.data || []); // adjust based on API

    } catch {
      setError("Failed to load users");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    const init= async () => {
      await loadUsers();
    }
    init();
  }, []);

  return (
    <div className="min-h-screen bg-gradient-to-br from-pink-100 to-purple-200">

      {/* Header */}
      <div className="sticky top-0 bg-white/70 backdrop-blur border-b p-4 flex justify-between items-center">
        <h1 className="text-xl font-bold">👥 Random Users</h1>

        <button
          onClick={loadUsers}
          className="px-4 py-2 bg-pink-500 text-white rounded-full shadow hover:bg-pink-600 transition"
        >
          Refresh 🔄
        </button>
      </div>

      {/* Content */}
      <div className="p-6">
        {loading && <Loader />}

        {error && (
          <p className="text-center text-red-500">{error}</p>
        )}

        {!loading && users.length > 0 && (
          <div className="grid gap-6 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4">
            {users.map((user, i) => (
              <UserCard key={i} user={user} />
            ))}
          </div>
        )}
      </div>
    </div>
  );
}