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
  };
}