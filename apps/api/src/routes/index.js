import { Router } from 'express';

export function createApiRoutes({ healthRoutes, deckRoutes, flashcardRoutes }) {
  const router = Router();

  router.use('/health', healthRoutes);
  router.use('/decks', deckRoutes);
  router.use('/flashcards', flashcardRoutes);

  return router;
}