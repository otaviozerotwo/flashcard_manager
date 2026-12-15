import { Router } from 'express';

export function createApiRoutes({ healthRoutes, deckRoutes }) {
  const router = Router();

  router.use('/health', healthRoutes);
  router.use('/decks', deckRoutes);

  return router;
}