import StatCard from "@/components/ui/StatCard";

export default function AdminDashboard() {
  return (
    <div>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <StatCard title="Total Utilisateurs" value="120" />
        <StatCard title="Enseignants" value="25" />
        <StatCard title="Étudiants" value="80" />
      </div>

      {/* Section secondaire */}
      <div className="mt-10 bg-white p-6 rounded-2xl shadow">
        <h2 className="text-xl font-semibold mb-4">
          Activité récente
        </h2>
        <p className="text-gray-500">
          Aucune activité récente pour le moment.
        </p>
      </div>
    </div>
  );
}