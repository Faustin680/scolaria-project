import { useState, useEffect } from "react";
import { useAuth } from "@clerk/clerk-react";
import apiClient, { setAuthToken } from "../../services/api";

export default function AdminDashboard() {
  const [usersCount, setUsersCount] = useState(null);
  const [loading, setLoading] = useState(true);
  const { getToken } = useAuth();

  useEffect(() => {
    let mounted = true;
    const fetchStats = async () => {
      try {
        const token = await getToken();
        setAuthToken(token);
        const res = await apiClient.get("/users");
        const users = res.data;
        if (mounted) {
          setUsersCount(Array.isArray(users) ? users.length : 0);
        }
      } catch (error) {
        console.error("Failed to load users for dashboard:", error);
        if (mounted) setUsersCount(0);
      } finally {
        if (mounted) setLoading(false);
      }
    };

    fetchStats();
    return () => { mounted = false; };
  }, [getToken]);

  return (
    <div className="space-y-6">
      <h1 className="text-3xl font-bold text-gray-800">Tableau de Bord Admin</h1>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <div className="bg-white p-6 rounded-lg shadow-md">
          <h3 className="font-semibold text-gray-700">Utilisateurs</h3>
          <p className="text-3xl font-bold text-blue-600 mt-2">{loading ? "..." : usersCount}</p>
        </div>
        <div className="bg-white p-6 rounded-lg shadow-md">
          <h3 className="font-semibold text-gray-700">Utilisateurs Actifs</h3>
          <p className="text-3xl font-bold text-green-600 mt-2">{loading ? "..." : Math.round((usersCount || 0) * 0.6)}</p>
        </div>
        <div className="bg-white p-6 rounded-lg shadow-md">
          <h3 className="font-semibold text-gray-700">Cours</h3>
          <p className="text-3xl font-bold text-purple-600 mt-2">24</p>
        </div>
      </div>

      <div className="bg-white p-6 rounded-lg shadow-md">
        <h2 className="text-xl font-semibold text-gray-800 mb-4">Dernière Activité</h2>
        <p className="text-gray-600">Aucune activité récente pour l'instant.</p>
      </div>
    </div>
  );
}

