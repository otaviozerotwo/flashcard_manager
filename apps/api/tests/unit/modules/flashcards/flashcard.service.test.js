import assert from 'node:assert/strict';
import { test } from 'node:test';

import { createFlashcardService } from '../../../../src/modules/flashcards/flashcard.service.js';

test('findByDeckId validates and converts the query deck id before querying the repository', async () => {
  const flashcards = [
    { id: 2, front: 'Question 2', back: 'Answer 2', deckId: 5 },
    { id: 3, front: 'Question 3', back: 'Answer 3', deckId: 5 },
  ];
  const calls = [];
  const flashcardRepository = {
    async findByDeckId(input) {
      calls.push(input);
      return flashcards;
    },
  };
  const service = createFlashcardService({ flashcardRepository });

  const result = await service.findByDeckId('5');

  assert.deepEqual(result, { ok: true, data: flashcards });
  assert.deepEqual(calls, [{ deckId: 5 }]);
});

test('findByDeckId returns an empty successful result when the repository finds no cards', async () => {
  const calls = [];
  const flashcardRepository = {
    async findByDeckId(input) {
      calls.push(input);
      return [];
    },
  };
  const service = createFlashcardService({ flashcardRepository });

  const result = await service.findByDeckId('8');

  assert.deepEqual(result, { ok: true, data: [] });
  assert.deepEqual(calls, [{ deckId: 8 }]);
});

test('findByDeckId rejects an invalid deck id without querying the repository', async () => {
  let repositoryCalled = false;
  const flashcardRepository = {
    async findByDeckId() {
      repositoryCalled = true;
      return [];
    },
  };
  const service = createFlashcardService({ flashcardRepository });

  const result = await service.findByDeckId('abc');

  assert.deepEqual(result, {
    ok: false,
    errors: { deckId: 'deckId must be a positive integer.' },
  });
  assert.equal(repositoryCalled, false);
});
