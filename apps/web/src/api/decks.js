import { apiRequest } from './client'

export const listDecks = () => {
  return apiRequest('/decks');
};

export const getDeckById = (id) => apiRequest(`/decks/${id}`);

export const createDeck = ({ name, subject, description }) => {
  return apiRequest('/decks', {
    method: 'POST',
    body: { name, subject, description },
  });
};
