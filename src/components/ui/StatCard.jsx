export default function StatCard({ title, value }) {
  return (
    <div className="bg-white rounded-2xl shadow-md p-6 hover:shadow-lg transition">
      <p className="text-sm text-gray-500 mb-2">{title}</p>
      <h3 className="text-3xl font-bold text-blue-700">{value}</h3>
    </div>
  );
}