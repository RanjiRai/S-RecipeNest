import api, { toArray } from './api';

export const bookmarkService = {
  getMyBookmarks: async () => {
    const response = await api.get('/bookmarks');
    return toArray(response);
  },

  addBookmark: async (recipeId) => {
    // Backend now expects { recipeId: number } in body
    const response = await api.post('/bookmarks', { recipeId });
    return response;
  },

  removeBookmark: async (bookmarkId) => {
    // Backend expects DELETE /api/bookmarks/{id}
    const response = await api.delete(`/bookmarks/${bookmarkId}`);
    return response;
  }
};
