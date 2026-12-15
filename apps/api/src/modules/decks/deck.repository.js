const DECK_COLUMNS = `
  id,
  name,
  description,
  created_at AS "createdAt"
`;

export function createDeckRepository({ pool }) {
  return {
    async create({ name, description }) {
      const { rows } = await pool.query(
        `
          INSERT INTO decks (name, description)
          VALUES ($1, $2)
          RETURNING ${DECK_COLUMNS}
        `,
        [name, description]
      );

      return rows[0];
    },

    async findAll() {
      const { rows } = await pool.query(
        `
          SELECT ${DECK_COLUMNS}
          FROM decks
          ORDER BY created_at DESC, id DESC
        `
      );

      return rows;
    },
  };
}