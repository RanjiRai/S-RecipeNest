import api from './api';

export const reviewService = {
    getByRecipe: (recipeId) => api.get(`/reviews/recipe/${recipeId}`),
    create: (recipeId, reviewData) => api.post(`/reviews/recipe/${recipeId}`, reviewData),
    delete: (id) => api.delete(`/reviews/${id}`),
};
