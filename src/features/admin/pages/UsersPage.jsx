import { useState } from "react";

export default function UsersPage() {
  const [users, setUsers] = useState([
    { id: 1, name: "Jean Dupont", email: "jean@test.com", role: "admin" },
    { id: 2, name: "Marie Martin", email: "marie@test.com", role: "parent" },
  ]);

  const [showModal, setShowModal] = useState(false);
  const [editingUser, setEditingUser] = useState(null);

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    role: "parent",
  });

  const openCreateModal = () => {
    setEditingUser(null);
    setFormData({ name: "", email: "", role: "parent" });
    setShowModal(true);
  };

  const openEditModal = (user) => {
    setEditingUser(user);
    setFormData(user);
    setShowModal(true);
  };

  const handleSubmit = () => {
    if (editingUser) {
      setUsers(
        users.map((u) =>
          u.id === editingUser.id ? { ...formData, id: u.id } : u
        )
      );
    } else {
      setUsers([...users, { ...formData, id: Date.now() }]);
    }

    setShowModal(false);
  };

  const confirmDelete = (id) => {
    if (window.confirm("Confirmer la suppression ?")) {
      setUsers(users.filter((u) => u.id !== id));
    }
  };

  return (
    <div className="bg-white rounded-2xl shadow p-6">

      <div className="flex justify-between items-center mb-6">
        <h2 className="text-xl font-semibold">Gestion des utilisateurs</h2>

        <button
          onClick={openCreateModal}
          className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-lg"
        >
          + Ajouter
        </button>
      </div>

      <table className="w-full border-collapse">
        <thead>
          <tr className="border-b text-left">
            <th className="pb-3">Nom</th>
            <th className="pb-3">Email</th>
            <th className="pb-3">Rôle</th>
            <th className="pb-3 text-right">Actions</th>
          </tr>
        </thead>

        <tbody>
          {users.map((user) => (
            <tr key={user.id} className="border-b hover:bg-gray-50">
              <td className="py-3">{user.name}</td>
              <td className="py-3">{user.email}</td>
              <td className="py-3 capitalize">{user.role}</td>
              <td className="py-3 text-right space-x-2">
                <button
                  onClick={() => openEditModal(user)}
                  className="px-3 py-1 text-sm bg-gray-200 rounded"
                >
                  Edit
                </button>

                <button
                  onClick={() => confirmDelete(user.id)}
                  className="px-3 py-1 text-sm bg-red-500 text-white rounded"
                >
                  Delete
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>

      {/* MODAL */}
      {showModal && (
        <div className="fixed inset-0 bg-black bg-opacity-30 flex justify-center items-center">
          <div className="bg-white rounded-2xl shadow p-6 w-96">
            <h3 className="text-lg font-semibold mb-4">
              {editingUser ? "Modifier utilisateur" : "Créer utilisateur"}
            </h3>

            <input
              type="text"
              placeholder="Nom"
              className="w-full border p-2 rounded mb-3"
              value={formData.name}
              onChange={(e) =>
                setFormData({ ...formData, name: e.target.value })
              }
            />

            <input
              type="email"
              placeholder="Email"
              className="w-full border p-2 rounded mb-3"
              value={formData.email}
              onChange={(e) =>
                setFormData({ ...formData, email: e.target.value })
              }
            />

            <select
              className="w-full border p-2 rounded mb-4"
              value={formData.role}
              onChange={(e) =>
                setFormData({ ...formData, role: e.target.value })
              }
            >
              <option value="admin">Admin</option>
              <option value="parent">Parent</option>
              <option value="student">Student</option>
            </select>

            <div className="flex justify-end space-x-2">
              <button
                onClick={() => setShowModal(false)}
                className="px-4 py-2 bg-gray-300 rounded"
              >
                Annuler
              </button>

              <button
                onClick={handleSubmit}
                className="px-4 py-2 bg-blue-600 text-white rounded"
              >
                {editingUser ? "Mettre à jour" : "Créer"}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}