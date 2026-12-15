import { Router } from 'express';

export function createDeckRoutes({ deckController }) {
  const router = Router();

  router.get('/', deckController.list);
  router.post('/', deckController.create);

  return router;
}