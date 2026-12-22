import { apiRequest } from './client'

export const listFlashcards = () => {
  const response = apiRequest('/flashcards');

  return response;
}