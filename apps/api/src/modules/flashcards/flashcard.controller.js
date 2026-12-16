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

    async list(_req, res) {
      const flashcards = await flashcardService.list();

      return res.status(200).json(flashcards);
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
          details: result.errrors,
        });
      }

      return res.status(200).json(result.data);
    },
  };
}