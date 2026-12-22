const DECK_COLUMNS = `
  id,
  name,
  description,
  created_at AS "createdAt",
  updated_at AS "updatedAt",
  subject
`;

export function createDeckRepository({ pool }) {
  return {
    async create({ name, description, subject }) {
      const { rows } = await pool.query(
        `
          INSERT INTO decks (name, description, subject)
          VALUES ($1, $2, $3)
          RETURNING ${DECK_COLUMNS}
        `,
        [name, description, subject]
      );

      return rows[0];
    },

    async findById({ id }) {
      const { rows } = await pool.query(
        `
          SELECT ${DECK_COLUMNS}
          FROM decks
          WHERE id = $1
        `,
        [id]
      );

      return rows[0] ?? null;
    },

    async findAll() {
      const { rows } = await pool.query(
        `
          SELECT ${DECK_COLUMNS}
          FROM decks
          ORDER BY updated_at DESC, id DESC
        `
      );

      return rows;
    },

    async update({ name, description, subject, id }) {
      const { rows } = await pool.query(
        `
          UPDATE decks
          SET name = $1,
            description = $2,
            subject = $3,
            updated_at = now()
          WHERE id = $4
          RETURNING ${DECK_COLUMNS}
        `,
        [name, description, subject, id]
      );

      return rows[0] ?? null;
    },

    async delete({ id }) {
      const { rows } = await pool.query(
        `
          DELETE FROM decks
          WHERE id = $1
          RETURNING id
        `,
        [id]
      );

      return rows[0] ?? null;
    },
  };
}