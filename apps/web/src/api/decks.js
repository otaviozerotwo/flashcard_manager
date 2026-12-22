import { apiRequest } from './client'

export const listDecks = () => {
  const response = apiRequest('/decks');

  return response;
}