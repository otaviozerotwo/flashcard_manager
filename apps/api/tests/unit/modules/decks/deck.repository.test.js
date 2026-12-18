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
  };
  const { pool, calls } = createPool([deck]);
  const repository = createDeckRepository({ pool });

  const result = await repository.create({
    name: deck.name,
    description: null,
  });

  assert.equal(result, deck);
  assert.equal(calls.length, 1);
  assert.match(calls[0].text, /INSERT INTO decks \(name, description\)/i);
  assert.match(calls[0].text, /VALUES \(\$1, \$2\)/i);
  assert.match(calls[0].text, /created_at AS "createdAt"/i);
  assert.deepEqual(calls[0].values, [deck.name, null]);
  assert.equal(calls[0].text.includes(deck.name), false);
});

test('findById uses a parameterized id and returns the matching deck', async () => {
  const deck = {
    id: 7,
    name: 'Biology',
    description: 'Cell basics',
    createdAt: new Date('2026-12-15T12:00:00.000Z'),
  };
  const { pool, calls } = createPool([deck]);
  const repository = createDeckRepository({ pool });

  const result = await repository.findById({ id: deck.id });

  assert.equal(result, deck);
  assert.equal(calls.length, 1);
  assert.match(calls[0].text, /SELECT[\s\S]+FROM decks/i);
  assert.match(calls[0].text, /WHERE id = \$1/i);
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

test('findAll returns rows ordered by creation time and id descending', async () => {
  const decks = [
    { id: 2, name: 'History', description: null },
    { id: 1, name: 'Biology', description: 'Cell basics' },
  ];
  const { pool, calls } = createPool(decks);
  const repository = createDeckRepository({ pool });

  const result = await repository.findAll();

  assert.equal(result, decks);
  assert.equal(calls.length, 1);
  assert.match(calls[0].text, /SELECT[\s\S]+FROM decks/i);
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
