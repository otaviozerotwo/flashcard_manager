import { apiRequest } from './client'

export const listFlashcards = ({ deckId } = {}) => {
  const query = deckId === undefined
    ? ''
    : `?deckId=${encodeURIComponent(deckId)}`;

  return apiRequest(`/flashcards${query}`);
};