export default function TeacherDashboard() {
  return (
    <div className="space-y-6">
      <h1 className="text-3xl font-bold text-gray-800">Mes Cours</h1>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div className="bg-white p-6 rounded-lg shadow-md">
          <h3 className="font-semibold text-gray-700">Mathématiques - 6A</h3>
          <p className="text-sm text-gray-600 mt-2">30 élèves</p>
          <button className="mt-4 px-4 py-2 bg-indigo-600 text-white rounded hover:bg-indigo-700 transition">
            Accéder au cours
          </button>
        </div>

        <div className="bg-white p-6 rounded-lg shadow-md">
          <h3 className="font-semibold text-gray-700">Sciences - 5B</h3>
          <p className="text-sm text-gray-600 mt-2">25 élèves</p>
          <button className="mt-4 px-4 py-2 bg-indigo-600 text-white rounded hover:bg-indigo-700 transition">
            Accéder au cours
          </button>
        </div>
      </div>

      <div className="bg-white p-6 rounded-lg shadow-md">
        <h2 className="text-xl font-semibold text-gray-800 mb-4">À Faire</h2>
        <ul className="space-y-2 text-gray-600">
          <li>• Corriger les examens du 6A</li>
          <li>• Préparer le dernier cours de Sciences</li>
          <li>• Répondre aux messages des parents</li>
        </ul>
      </div>
    </div>
  );
}
