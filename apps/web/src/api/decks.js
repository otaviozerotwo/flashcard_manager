import { apiRequest } from './client'

export const listDecks = () => {
  return apiRequest('/decks');
};

export const getDeckById = (id) => apiRequest(`/decks/${id}`);
