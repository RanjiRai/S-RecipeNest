import api, { toArray } from './api';

export const chefService = {
    getAll: async () => {
        const response = await api.get('/chefs');
        return toArray(response);
    },
    getAllChefsAdmin: async () => {
        const response = await api.get('/chefs/admin/all');
        return toArray(response);
    },
    getById: (id) => api.get(`/chefs/${id}`),
    create: (chefData) => api.post('/chefs', chefData),
    update: (id, chefData) => api.put(`/chefs/${id}`, chefData),
    approveChef: (id) => api.put(`/chefs/${id}/approve`),
    rejectChef: (id) => api.put(`/chefs/${id}/reject`),
    delete: (id) => api.delete(`/chefs/${id}`),
};
