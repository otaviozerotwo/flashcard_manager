import { Router } from 'express';

export function createFlashcardRoutes({ flashcardController }) {
  const router = Router();

  router.get('/', flashcardController.list);
  router.post('/', flashcardController.create);
  router.get('/:id', flashcardController.findById);

  return router;
}