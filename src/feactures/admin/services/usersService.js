import api from "../../../services/api";

export const usersService = {
  async getAll() {
    const response = await api.get("/users");
    return response.data;
  },

  async updateRole(userId, role) {
    const response = await api.put(`/users/${userId}/role`, { role });
    return response.data;
  },
};
