import { Router } from 'express';

export function createDeckRoutes({ deckController }) {
  const router = Router();

  router.get('/', deckController.list);
  router.post('/', deckController.create);
  router.get('/:id', deckController.findById);

  return router;
}