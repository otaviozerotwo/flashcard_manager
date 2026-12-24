import assert from 'node:assert/strict';
import { test } from 'node:test';

import { createDeckService } from '../../../../src/modules/decks/deck.service.js';

function createService({ 
  deck = { id: 1, name: 'Biology', description: null, subject: 'BIOLOGY' },
  findByIdResult = deck,
  updateResult = deck,
  deleteResult = { id: deck.id },
} = {}) {
  const calls = {
    create: [],
    findById: [],
    update: [],
    delete: [],
  };
  const listedDecks = [deck];

  const deckRepository = {
    async create(input) {
      calls.create.push(input);
      return deck;
    },
    async findById(input) {
      calls.findById.push(input);
      return findByIdResult;
    },
    async findAll() {
      return listedDecks;
    },
    async update(input) {
      calls.update.push(input);
      return updateResult;
    },
    async delete(input) {
      calls.delete.push(input);
      return deleteResult;
    },
  };

  return {
    service: createDeckService({ deckRepository }),
    calls,
    createCalls: calls.create,
    listedDecks,
  };
}

test('create trims and normalizes input before calling the repository', async () => {
  const deck = {
    id: 1,
    name: 'Biology',
    description: 'Cell basics',
    subject: 'BIOLOGY',
  };
  const { service, createCalls } = createService({ deck });

  const result = await service.create({
    name: '  Biology  ',
    description: '  Cell basics  ',
    subject: '  Biology  ',
  });

  assert.deepEqual(result, { ok: true, data: deck });
  assert.deepEqual(createCalls, [
    { name: 'Biology', description: 'Cell basics', subject: 'BIOLOGY' },
  ]);
});

test('create uses null when description is omitted, null, or blank', async (t) => {
  const inputs = [
    { name: 'Biology', subject: 'Biology' },
    { name: 'Biology', description: null, subject: 'Biology' },
    { name: 'Biology', description: '   ', subject: 'Biology' },
  ];

  for (const input of inputs) {
    await t.test(JSON.stringify(input), async () => {
      const { service, createCalls } = createService();

      const result = await service.create(input);

      assert.equal(result.ok, true);
      assert.deepEqual(createCalls, [
        { name: 'Biology', description: null, subject: 'BIOLOGY' },
      ]);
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
    { subject: 'Biology' },
    { name: '   ', subject: 'Biology' },
    { name: 42, subject: 'Biology' },
    { name: 'x'.repeat(121), subject: 'Biology' },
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
    { name: 'Biology', description: 42, subject: 'Biology' },
    { name: 'Biology', description: 'x'.repeat(1001), subject: 'Biology' },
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
    service.create({ name: 'Biology', subject: 'Biology' }),
    (error) => error === databaseError
  );
});

test('update trims and normalizes input before calling the repository', async () => {
  const updatedDeck = {
    id: 1,
    name: 'Biology',
    description: 'Cell basics',
    subject: 'BIOLOGY',
    createdAt: new Date('2026-12-15T12:00:00.000Z'),
    updatedAt: new Date('2026-12-15T12:00:00.000Z'),
  };
  const updateCalls = [];
  
  const service = createDeckService({
    deckRepository: {
      async update(input) {
        updateCalls.push(input);
        return updatedDeck;
      },
    },
  });

  const result = await service.update('1', {
    name: ' Biology ',
    description: ' Cell basics ',
    subject: ' Biology ',
  });

  assert.deepEqual(result, { ok: true, data: updatedDeck });
  assert.deepEqual(updateCalls, [
    { name: 'Biology', description: 'Cell basics', subject: 'BIOLOGY', id: 1 },
  ]);
});

test('update accepts a null description when the property is present', async () => {
  const { service, calls } = createService();

  const result = await service.update(1, {
    name: '  Biology  ',
    description: null,
    subject: 'Biology',
  });

  assert.deepEqual(result, {
    ok: true,
    data: { id: 1, name: 'Biology', description: null, subject: 'BIOLOGY' },
  });
  assert.deepEqual(calls.update, [
    { name: 'Biology', description: null, subject: 'BIOLOGY', id: 1 },
  ]);
});

test('update rejects invalid ids without calling the repository', async (t) => {
  const invalidIds = [undefined, null, 0, -1, 1.5, 'abc', '2147483648'];

  for (const id of invalidIds) {
    await t.test(String(id), async () => {
      const { service, calls } = createService();

      const result = await service.update(id, {
        name: 'Biology',
        description: null,
        subject: 'Biology',
      });

      assert.deepEqual(result, {
        ok: false,
        errors: { id: 'id must be a positive integer.' },
      });
      assert.equal(calls.update.length, 0);
    });
  }
});

test('update rejects invalid bodies without calling the repository', async () => {
  const invalidInputs = [
    { input: null, error: 'body' },
    { input: { name: 'Biology', subject: 'Biology' }, error: 'description' },
    {
      input: { name: '   ', description: 'Cell basics', subject: 'Biology' },
      error: 'name',
    },
    {
      input: { name: 'Biology', description: 42, subject: 'Biology' },
      error: 'description',
    },
    {
      input: { name: 'Biology', description: 'x'.repeat(1001), subject: 'Biology' },
      error: 'description',
    },
    {
      input: { name: 'x'.repeat(121), description: null, subject: 'Biology' },
      error: 'name',
    },
  ];

  for (const { input, error } of invalidInputs) {
    const { service, calls } = createService();

    const result = await service.update(1, input);

    assert.equal(result.ok, false);
    assert.equal(typeof result.errors[error], 'string');
    assert.equal(calls.update.length, 0);
  }
});

test('update returns notFound when the repository has no matching deck', async () => {
  const { service, calls } = createService({ updateResult: null });

  const result = await service.update(1, {
    name: 'Biology',
    description: null,
    subject: 'Biology',
  });

  assert.deepEqual(result, { ok: false, notFound: true });
  assert.deepEqual(calls.update, [
    { name: 'Biology', description: null, subject: 'BIOLOGY', id: 1 },
  ]);
});

test('update propagates repository errors', async () => {
  const databaseError = new Error('Database unavailable');
  const service = createDeckService({
    deckRepository: {
      async update() {
        throw databaseError;
      },
    },
  });

  await assert.rejects(
    service.update(1, { name: 'Biology', description: null, subject: 'Biology' }),
    (error) => error === databaseError
  );
});

test('delete returns the deleted deck from the repository', async () => {
  const deletedDeck = { id: 1 };
  const { service, calls } = createService({ deleteResult: deletedDeck });

  const result = await service.delete('1');

  assert.deepEqual(result, { ok: true, data: deletedDeck });
  assert.deepEqual(calls.delete, [{ id: 1 }]);
});

test('delete rejects invalid ids without calling the repository', async (t) => {
  const invalidIds = [undefined, null, 0, -1, 1.5, 'abc', '2147483648'];

  for (const id of invalidIds) {
    await t.test(String(id), async () => {
      const { service, calls } = createService();

      const result = await service.delete(id);

      assert.deepEqual(result, {
        ok: false,
        errors: { id: 'id must be a positive integer.' },
      });
      assert.equal(calls.delete.length, 0);
    });
  }
});

test('delete returns notFound when the repository has no matching deck', async () => {
  const { service, calls } = createService({ deleteResult: null });

  const result = await service.delete(999);

  assert.deepEqual(result, { ok: false, notFound: true });
  assert.deepEqual(calls.delete, [{ id: 999 }]);
});

test('delete propagates repository errors', async () => {
  const databaseError = new Error('Database unavailable');
  const service = createDeckService({
    deckRepository: {
      async delete() {
        throw databaseError;
      },
    },
  });

  await assert.rejects(
    service.delete(1),
    (error) => error === databaseError
  );
});
