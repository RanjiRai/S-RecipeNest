import api, { toArray } from './api';

export const userService = {
    getAll: async () => {
        const response = await api.get('/users');
        return toArray(response);
    },
    getById: (id) => api.get(`/users/${id}`),
    updateProfile: (data) => api.put('/users/profile', data),
    delete: (id) => api.delete(`/users/${id}`),
};
