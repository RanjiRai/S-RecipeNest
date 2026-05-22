import api, { toArray } from './api';

export const recipeService = {
  getRecipes: async (params = '') => {
    const response = await api.get(`/recipes${params ? `?${params}` : ''}`);
    return toArray(response);
  },

  getAll: async (params = '') => {
    const response = await api.get(`/recipes${params ? `?${params}` : ''}`);
    return toArray(response);
  },

  getAllAdmin: async (params = '') => {
    const response = await api.get(`/recipes/admin/all${params ? `?${params}` : ''}`);
    return toArray(response);
  },

  getRecipeById: async (id) => {
    const response = await api.get(`/recipes/${id}`);
    return response || null;
  },

  getById: async (id) => {
    const response = await api.get(`/recipes/${id}`);
    return response || null;
  },

  createRecipe: async (recipeData) => {
    const response = await api.post('/recipes', recipeData);
    return response;
  },

  create: async (recipeData) => {
    const response = await api.post('/recipes', recipeData);
    return response;
  },

  updateRecipe: async (id, recipeData) => {
    const response = await api.put(`/recipes/${id}`, recipeData);
    return response;
  },

  update: async (id, recipeData) => {
    const response = await api.put(`/recipes/${id}`, recipeData);
    return response;
  },

  deleteRecipe: async (id) => {
    const response = await api.delete(`/recipes/${id}`);
    return response;
  },

  delete: async (id) => {
    const response = await api.delete(`/recipes/${id}`);
    return response;
  },
  
  approveRecipe: (id) => api.put(`/recipes/${id}/approve`),
  rejectRecipe: (id) => api.put(`/recipes/${id}/reject`),
  getMyRecipes: async () => {
    return await api.request("/recipes/my-recipes");
  }
};
