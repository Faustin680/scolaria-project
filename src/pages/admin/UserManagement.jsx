import React, { useEffect, useState } from "react";
import apiClient from "../../services/api";

export default function UserManagement() {
	const [users, setUsers] = useState([]);
	const [loading, setLoading] = useState(false);
	const [error, setError] = useState(null);
	const [form, setForm] = useState({ name: "", email: "", role: "student" });
	const [editingId, setEditingId] = useState(null);

	useEffect(() => {
		fetchUsers();
	}, []);

	async function fetchUsers() {
	setLoading(true);
	setError(null);
	try {
			const res = await apiClient.get("/users");
			setUsers(res.data || []);
		} catch (err) {
			setError(err.message || "Erreur lors de la récupération des utilisateurs.");
		} finally {
			setLoading(false);
		}
	}

	function handleChange(e) {
		const { name, value } = e.target;
		setForm((s) => ({ ...s, [name]: value }));
	}
	async function handleCreate(e) {
		e.preventDefault();
		try {
	const res = await apiClient.post("/users", form);
	setUsers((u) => [res.data, ...u]);
	setForm({ name: "", email: "", role: "student" });
		} catch (err) {
			alert(err.response?.data?.message || err.message || "Impossible de créer l'utilisateur.");
		}
	}

	function startEdit(user) {
		setEditingId(user.id || user._id);
		setForm({ name: user.name || "", email: user.email || "", role: user.role || "student" });
	}
	async function handleUpdate(e) {
		e.preventDefault();
		const id = editingId;
		if (!id) return;
		try {
			const res = await apiClient.put(`/users/${id}`, form);
	setUsers((u) => u.map((x) => (x.id === id || x._id === id ? res.data : x)));
	setEditingId(null);
	setForm({ name: "", email: "", role: "student" });
		} catch (err) {
			alert(err.response?.data?.message || err.message || "Impossible de mettre à jour l'utilisateur.");
		}
	}

	async function handleDelete(id) {
	const ok = window.confirm("Supprimer cet utilisateur ? Cette action est irréversible.");
	if (!ok) return;
	try {
			await apiClient.delete(`/users/${id}`);
			setUsers((u) => u.filter((x) => x.id !== id && x._id !== id));
		} catch (err) {
			alert(err.response?.data?.message || err.message || "Impossible de supprimer l'utilisateur.");
		}
	}

	return (
		<div className="p-6">
	<h1 className="text-2xl font-semibold mb-4">Gestion des utilisateurs</h1>

	<section className="mb-6">
				<form onSubmit={editingId ? handleUpdate : handleCreate} className="flex gap-2 items-end">
					<div className="flex flex-col">
						<label className="text-sm">Nom</label>
						<input name="name" value={form.name} onChange={handleChange} className="border rounded px-2 py-1" />
					</div>
					<div className="flex flex-col">
						<label className="text-sm">Email</label>
						<input name="email" value={form.email} onChange={handleChange} className="border rounded px-2 py-1" />
					</div>
					<div className="flex flex-col">
						<label className="text-sm">Rôle</label>
						<select name="role" value={form.role} onChange={handleChange} className="border rounded px-2 py-1">
			  <option value="admin">Admin</option>
			  <option value="teacher">Teacher</option>
			  <option value="parent">Parent</option>
							<option value="student">Student</option>
						</select>
					</div>
					<div>
						<button type="submit" className="bg-blue-600 text-white px-4 py-2 rounded">
							{editingId ? "Mettre à jour" : "Créer"}
						</button>
						{editingId && (
							<button
								type="button"
								onClick={() => {
									setEditingId(null);
									setForm({ name: "", email: "", role: "student" });
								}}
								className="ml-2 px-3 py-2 border rounded"
							>
								Annuler
							</button>
						)}
					</div>
				</form>
	</section>

	<section>
				{loading ? (
					<p>Chargement...</p>
				) : error ? (
					<p className="text-red-600">{error}</p>
				) : (
					<div className="overflow-x-auto">
						<table className="min-w-full bg-white border">
							<thead>
								<tr>
				  <th className="px-4 py-2 border">#</th>
				  <th className="px-4 py-2 border">Nom</th>
				  <th className="px-4 py-2 border">Email</th>
									<th className="px-4 py-2 border">Rôle</th>
									<th className="px-4 py-2 border">Actions</th>
								</tr>
							</thead>
							<tbody>
								{users.map((u, idx) => (
									<tr key={u.id || u._id || idx} className="odd:bg-gray-50">
										<td className="px-4 py-2 border">{idx + 1}</td>
										<td className="px-4 py-2 border">{u.name}</td>
					<td className="px-4 py-2 border">{u.email}</td>
					<td className="px-4 py-2 border">{u.role}</td>
					<td className="px-4 py-2 border">
											<button
												onClick={() => startEdit(u)}
												className="mr-2 px-3 py-1 bg-yellow-400 rounded text-sm"
											>
												Éditer
											</button>
											<button onClick={() => handleDelete(u.id || u._id)} className="px-3 py-1 bg-red-600 text-white rounded text-sm">
												Supprimer
											</button>
										</td>
									</tr>
								))}
							</tbody>
						</table>
					</div>
				)}
			</section>
			</div>
		);
	}