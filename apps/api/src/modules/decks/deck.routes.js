import { Router } from 'express';

export function createDeckRoutes({ deckController }) {
  const router = Router();

  router.get('/', deckController.list);
  router.post('/', deckController.create);
  router.get('/:id', deckController.findById);
  router.put('/:id', deckController.update);
  router.delete('/:id', deckController.delete);

  return router;
}