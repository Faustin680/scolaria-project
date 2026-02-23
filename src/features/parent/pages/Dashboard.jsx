export default function ParentDashboard() {
  return (
    <div className="space-y-6">
      <h1 className="text-3xl font-bold text-gray-800">Mes Enfants</h1>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div className="bg-white p-6 rounded-lg shadow-md">
          <h3 className="font-semibold text-gray-700">Emma Dupont</h3>
          <p className="text-sm text-gray-600 mt-2">Classe: 6A</p>
          <div className="mt-4">
            <p className="text-sm font-semibold text-gray-700">Moyenne: 16/20</p>
            <button className="mt-2 px-4 py-2 bg-emerald-600 text-white rounded hover:bg-emerald-700 transition">
              Voir les détails
            </button>
          </div>
        </div>

        <div className="bg-white p-6 rounded-lg shadow-md">
          <h3 className="font-semibold text-gray-700">Lucas Dupont</h3>
          <p className="text-sm text-gray-600 mt-2">Classe: 4C</p>
          <div className="mt-4">
            <p className="text-sm font-semibold text-gray-700">Moyenne: 13/20</p>
            <button className="mt-2 px-4 py-2 bg-emerald-600 text-white rounded hover:bg-emerald-700 transition">
              Voir les détails
            </button>
          </div>
        </div>
      </div>

      <div className="bg-white p-6 rounded-lg shadow-md">
        <h2 className="text-xl font-semibold text-gray-800 mb-4">Messages des Enseignants</h2>
        <p className="text-gray-600">Aucun message non lu.</p>
      </div>
    </div>
  );
}
