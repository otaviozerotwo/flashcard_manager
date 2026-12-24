export function createFlashcardController({ flashcardService }) {
  return {
    async create(req, res) {
      const result = await flashcardService.create(req.body);

      if (!result.ok) {
        return res.status(400).json({
          error: 'Invalid data from flashcard.',
          details: result.errors,
        });
      }

      return res.status(201).json(result.data);
    },

    async list(req, res) {
      const { deckId } = req.query;

      if (deckId === undefined) {
        const flashcards = await flashcardService.list();
        return res.status(200).json(flashcards);
      }

      const result = await flashcardService.findByDeckId(deckId);

      if (!result.ok) {
        return res.status(400).json({
          error: 'Invalid deckId for flashcards.',
          details: result.errors,
        });
      }

      return res.status(200).json(result.data);
    },

    async findById(req, res) {
      const { id } = req.params;
      const result = await flashcardService.findById(id);

      if (!result.ok) {
        if (result.notFound) {
          return res.status(404).json({ error: 'Flashcard not found.' });
        }

        return res.status(400).json({
          error: 'Invalid id for flashcard.',
          details: result.errors,
        });
      }

      return res.status(200).json(result.data);
    },

    async update(req, res) {
      const { id } = req.params;
      const result = await flashcardService.update(id, req.body);

      if (!result.ok) {
        if (result.notFound) {
          return res.status(404).json({ error: 'Flashcard not found.' });
        }

        const error = Object.hasOwn(result.errors ?? {}, 'id')
          ? 'Invalid id for flashcard.'
          : 'Invalid data for flashcard update.'

        return res.status(400).json({
          error,
          details: result.errors,
        });
      }

      return res.status(200).json(result.data);
    },

    async delete(req, res) {
      const { id } = req.params;
      const result = await flashcardService.delete(id);

      if (!result.ok) {
        if (result.notFound) {
          return res.status(404).json({ error: 'Flashcard not found.' });
        }

        return res.status(400).json({
          error: 'Invalid id for flashcard.',
          details: result.errors,
        });
      }

      return res.status(204).json(result.data);
    },
  };
}