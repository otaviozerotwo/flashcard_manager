import assert from 'node:assert/strict';
import { test } from 'node:test';

import { createDeckService } from '../../../../src/modules/decks/deck.service.js';

function createService({ deck = { id: 1, name: 'Biology', description: null } } = {}) {
  const createCalls = [];
  const listedDecks = [deck];

  const deckRepository = {
    async create(input) {
      createCalls.push(input);
      return deck;
    },
    async findAll() {
      return listedDecks;
    },
  };

  return {
    service: createDeckService({ deckRepository }),
    createCalls,
    listedDecks,
  };
}

test('create trims and normalizes input before calling the repository', async () => {
  const deck = {
    id: 1,
    name: 'Biology',
    description: 'Cell basics',
  };
  const { service, createCalls } = createService({ deck });

  const result = await service.create({
    name: '  Biology  ',
    description: '  Cell basics  ',
  });

  assert.deepEqual(result, { ok: true, data: deck });
  assert.deepEqual(createCalls, [
    { name: 'Biology', description: 'Cell basics' },
  ]);
});

test('create uses null when description is omitted, null, or blank', async (t) => {
  const inputs = [
    { name: 'Biology' },
    { name: 'Biology', description: null },
    { name: 'Biology', description: '   ' },
  ];

  for (const input of inputs) {
    await t.test(JSON.stringify(input), async () => {
      const { service, createCalls } = createService();

      const result = await service.create(input);

      assert.equal(result.ok, true);
      assert.deepEqual(createCalls, [{ name: 'Biology', description: null }]);
    });
  }
});

test('create rejects a non-object body without calling the repository', async () => {
  for (const input of [null, [], 'not an object']) {
    const { service, createCalls } = createService();

    const result = await service.create(input);

    assert.deepEqual(result, {
      ok: false,
      errors: { body: 'The body should be an object.' },
    });
    assert.equal(createCalls.length, 0);
  }
});

test('create rejects missing, blank, non-string, and overlong names', async () => {
  const invalidInputs = [
    {},
    { name: '   ' },
    { name: 42 },
    { name: 'x'.repeat(121) },
  ];

  for (const input of invalidInputs) {
    const { service, createCalls } = createService();

    const result = await service.create(input);

    assert.equal(result.ok, false);
    assert.equal(typeof result.errors.name, 'string');
    assert.equal(createCalls.length, 0);
  }
});

test('create rejects a non-string or overlong description', async () => {
  const invalidInputs = [
    { name: 'Biology', description: 42 },
    { name: 'Biology', description: 'x'.repeat(1001) },
  ];

  for (const input of invalidInputs) {
    const { service, createCalls } = createService();

    const result = await service.create(input);

    assert.equal(result.ok, false);
    assert.equal(typeof result.errors.description, 'string');
    assert.equal(createCalls.length, 0);
  }
});

test('list returns the repository result', async () => {
  const { service, listedDecks } = createService();

  const result = await service.list();

  assert.equal(result, listedDecks);
});

test('create propagates repository errors', async () => {
  const databaseError = new Error('Database unavailable');
  const service = createDeckService({
    deckRepository: {
      async create() {
        throw databaseError;
      },
    },
  });

  await assert.rejects(
    service.create({ name: 'Biology' }),
    (error) => error === databaseError
  );
});
