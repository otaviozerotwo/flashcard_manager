import assert from 'node:assert/strict';
import { test } from 'node:test';

import { createDeckRepository } from '../../../../src/modules/decks/deck.repository.js';

function createPool(rows) {
  const calls = [];

  return {
    calls,
    pool: {
      async query(text, values) {
        calls.push({ text, values });
        return { rows };
      },
    },
  };
}

test('create uses a parameterized INSERT and returns the inserted row', async () => {
  const deck = {
    id: 7,
    name: "Biology'); DROP TABLE decks; --",
    description: null,
    createdAt: new Date('2026-12-15T12:00:00.000Z'),
    updatedAt: new Date('2026-12-15T12:00:00.000Z'),
    subject: 'BIOLOGY',
  };
  const { pool, calls } = createPool([deck]);
  const repository = createDeckRepository({ pool });

  const result = await repository.create({
    name: deck.name,
    description: null,
    subject: deck.subject,
  });

  assert.equal(result, deck);
  assert.equal(calls.length, 1);
  assert.match(calls[0].text, /INSERT INTO decks \(name, description, subject\)/i);
  assert.match(calls[0].text, /VALUES \(\$1, \$2, \$3\)/i);
  assert.match(calls[0].text, /created_at AS "createdAt"/i);
  assert.match(calls[0].text, /updated_at AS "updatedAt"/i);
  assert.match(calls[0].text, /subject/i);
  assert.deepEqual(calls[0].values, [deck.name, null, deck.subject]);
  assert.equal(calls[0].text.includes(deck.name), false);
});

test('findById uses a parameterized id and returns the matching deck', async () => {
  const deck = {
    id: 7,
    name: 'Biology',
    description: 'Cell basics',
    createdAt: new Date('2026-12-15T12:00:00.000Z'),
    updatedAt: new Date('2026-12-15T12:00:00.000Z'),
    subject: 'BIOLOGY',
  };
  const { pool, calls } = createPool([deck]);
  const repository = createDeckRepository({ pool });

  const result = await repository.findById({ id: deck.id });

  assert.equal(result, deck);
  assert.equal(calls.length, 1);
  assert.match(calls[0].text, /SELECT[\s\S]+FROM decks/i);
  assert.match(calls[0].text, /WHERE id = \$1/i);
  assert.match(calls[0].text, /subject/i);
  assert.deepEqual(calls[0].values, [deck.id]);
  assert.equal(calls[0].text.includes(String(deck.id)), false);
});

test('findById returns null when no deck matches the id', async () => {
  const { pool, calls } = createPool([]);
  const repository = createDeckRepository({ pool });

  const result = await repository.findById({ id: 999 });

  assert.equal(result, null);
  assert.equal(calls.length, 1);
  assert.deepEqual(calls[0].values, [999]);
});

test('findAll returns rows ordered by update time and id descending', async () => {
  const decks = [
    { id: 2, name: 'History', description: null, subject: 'HISTORY' },
    { id: 1, name: 'Biology', description: 'Cell basics', subject: 'BIOLOGY' },
  ];
  const { pool, calls } = createPool(decks);
  const repository = createDeckRepository({ pool });

  const result = await repository.findAll();

  assert.equal(result, decks);
  assert.equal(calls.length, 1);
  assert.match(calls[0].text, /SELECT[\s\S]+FROM decks/i);
  assert.match(calls[0].text, /subject/i);
  assert.match(calls[0].text, /ORDER BY updated_at DESC, id DESC/i);
  assert.equal(calls[0].values, undefined);
});

test('repository propagates database errors', async () => {
  const databaseError = new Error('Database unavailable');
  const repository = createDeckRepository({
    pool: {
      async query() {
        throw databaseError;
      },
    },
  });

  await assert.rejects(repository.findAll(), (error) => error === databaseError);
});

test('update uses parameterized values, updates the timestamp, and returns the updated deck', async () => {
  const deck = {
    id: 3,
    name: 'JavaScript B\u00e1sico',
    description: 'Conceitos e tecnologias relacionadas ao JavaScript b\u00e1sico',
    createdAt: new Date('2026-12-15T12:00:00.000Z'),
    updatedAt: new Date('2026-12-18T12:00:00.000Z'),
    subject: 'PROGRAMMING',
  };
  const { pool, calls } = createPool([deck]);
  const repository = createDeckRepository({ pool });

  const result = await repository.update({
    name: deck.name,
    description: deck.description,
    subject: deck.subject,
    id: deck.id,
  });

  assert.equal(result, deck);
  assert.equal(calls.length, 1);
  const query = calls[0].text.replace(/\s+/g, ' ').trim();
  assert.equal(
    query,
    'UPDATE decks SET name = $1, description = $2, subject = $3, updated_at = now() WHERE id = $4 RETURNING id, name, description, created_at AS "createdAt", updated_at AS "updatedAt", subject'
  );
  assert.deepEqual(calls[0].values, [deck.name, deck.description, deck.subject, deck.id]);
  assert.equal(calls[0].text.includes(deck.name), false);
  assert.equal(calls[0].text.includes(deck.description), false);
});

test('update returns null when no deck matches the id', async () => {
  const input = {
    name: 'JavaScript B\u00e1sico',
    description: 'Conceitos e tecnologias relacionadas ao JavaScript b\u00e1sico',
    subject: 'PROGRAMMING',
    id: 999,
  };
  const { pool, calls } = createPool([]);
  const repository = createDeckRepository({ pool });

  const result = await repository.update(input);

  assert.equal(result, null);
  assert.equal(calls.length, 1);
  assert.match(calls[0].text, /subject = \$3/i);
  assert.match(calls[0].text, /WHERE id = \$4/i);
  assert.deepEqual(calls[0].values, [input.name, input.description, input.subject, input.id]);
});

test('delete removes a deck by parameterized id and returns the deleted id', async () => {
  const deletedDeck = { id: 42 };
  const { pool, calls } = createPool([deletedDeck]);
  const repository = createDeckRepository({ pool });

  const result = await repository.delete({ id: deletedDeck.id });

  assert.deepEqual(result, deletedDeck);
  assert.equal(calls.length, 1);
  const query = calls[0].text.replace(/\s+/g, ' ').trim();
  assert.equal(query, 'DELETE FROM decks WHERE id = $1 RETURNING id');
  assert.deepEqual(calls[0].values, [deletedDeck.id]);
});

test('delete returns null when no deck matches the id', async () => {
  const id = 999;
  const { pool, calls } = createPool([]);
  const repository = createDeckRepository({ pool });

  const result = await repository.delete({ id });

  assert.equal(result, null);
  assert.equal(calls.length, 1);
  const query = calls[0].text.replace(/\s+/g, ' ').trim();
  assert.equal(query, 'DELETE FROM decks WHERE id = $1 RETURNING id');
  assert.deepEqual(calls[0].values, [id]);
});
