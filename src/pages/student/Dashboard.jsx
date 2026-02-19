export default function StudentDashboard() {
  return (
    <div className="space-y-6">
      <h1 className="text-3xl font-bold text-gray-800">Mon Tableau de Bord</h1>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <div className="bg-white p-6 rounded-lg shadow-md">
          <h3 className="font-semibold text-gray-700">Mes Cours</h3>
          <p className="text-3xl font-bold text-blue-600 mt-2">6</p>
        </div>
        <div className="bg-white p-6 rounded-lg shadow-md">
          <h3 className="font-semibold text-gray-700">Moyenne</h3>
          <p className="text-3xl font-bold text-green-600 mt-2">15/20</p>
        </div>
        <div className="bg-white p-6 rounded-lg shadow-md">
          <h3 className="font-semibold text-gray-700">Travaux à Faire</h3>
          <p className="text-3xl font-bold text-orange-600 mt-2">3</p>
        </div>
      </div>

      <div className="bg-white p-6 rounded-lg shadow-md">
        <h2 className="text-xl font-semibold text-gray-800 mb-4">Mes Cours</h2>
        <div className="space-y-2">
          <p className="text-gray-600">📚 Mathématiques</p>
          <p className="text-gray-600">🧪 Sciences</p>
          <p className="text-gray-600">📖 Français</p>
          <p className="text-gray-600">🌍 Histoire-Géographie</p>
          <p className="text-gray-600">🎨 Arts Plastiques</p>
          <p className="text-gray-600">⚽ Éducation Physique</p>
        </div>
      </div>
    </div>
  );
}
