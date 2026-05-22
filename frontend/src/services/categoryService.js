import api, { toArray } from './api';

export const categoryService = {
    getAll: async () => {
        const response = await api.get('/categories');
        return toArray(response);
    },
    getById: (id) => api.get(`/categories/${id}`),
    create: (categoryData) => api.post('/categories', categoryData),
    update: (id, categoryData) => api.put(`/categories/${id}`, categoryData),
    delete: (id) => api.delete(`/categories/${id}`),
};
