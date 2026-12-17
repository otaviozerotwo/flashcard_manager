export function createDeckController({ deckService }) {
  return {
    async create(req, res) {
      const result = await deckService.create(req.body);

      if (!result.ok) {
        return res.status(400).json({
          error: 'Invalid data from deck.',
          details: result.errors,
        });
      }

      return res.status(201).json(result.data);
    },

    async list(_req, res) {
      const decks = await deckService.list();

      return res.status(200).json(decks);
    },

    async findById(req, res) {
      const { id } = req.params;
      const result = await deckService.findById(id);

      if (!result.ok) {
        if (result.notFound) {
          return res.status(404).json({ error: 'Deck not found.' });
        }

        return res.status(400).json({
          error: 'Invalid id for deck.',
          details: result.errors,
        });
      }

      return res.status(200).json(result.data);
    },
  };
}