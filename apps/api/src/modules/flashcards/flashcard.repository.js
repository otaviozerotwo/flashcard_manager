const FLASHCARD_COLUMNS = `
  id,
  front,
  back,
  created_at AS "createdAt",
  deck_id AS "deckId",
  updated_at AS "updatedAt"
`;

export function createFlashcardRepository({ pool }) {
  return {
    async create({ front, back, deckId }) {
      const { rows } = await pool.query(
        `
          INSERT INTO flashcards (front, back, deck_id)
          VALUES ($1, $2, $3)
          RETURNING ${FLASHCARD_COLUMNS}
        `,
        [front, back, deckId]
      );

      return rows[0];
    },

    async findById({ id }) {
      const { rows } = await pool.query(
        `
          SELECT ${FLASHCARD_COLUMNS}
          FROM flashcards
          WHERE id = $1
        `,
        [id]
      );

      return rows[0] ?? null;
    },

    async findByDeckId({ deckId }) {
      const { rows } = await pool.query(
        `
          SELECT
            id,
            front,
            back,
            deck_id AS "deckId"
          FROM flashcards
          WHERE deck_id = $1
          ORDER BY id;
        `,
        [deckId]
      );

      return rows;
    },

    async findAll() {
      const { rows } = await pool.query(
        `
          SELECT ${FLASHCARD_COLUMNS}
          FROM flashcards
          ORDER BY updated_at DESC, id DESC
        `
      );

      return rows;
    },

    async update({ id, front, back, deckId }) {
      const { rows } = await pool.query(
        `
          UPDATE flashcards
          SET front = $1,
            back = $2,
            deck_id = $3,
            updated_at = now()
          WHERE id = $4
          RETURNING ${FLASHCARD_COLUMNS}
        `,
        [front, back, deckId, id]
      );

      return rows[0] ?? null;
    },

    async delete({ id }) {
      const { rows } = await pool.query(
        `
          DELETE FROM flashcards
          WHERE id = $1
          RETURNING id
        `,
        [id]
      );

      return rows[0] ?? null;
    },
  };
}