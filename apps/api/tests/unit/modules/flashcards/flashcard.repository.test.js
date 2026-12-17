import assert from 'node:assert/strict';
import { test } from 'node:test';

import { createFlashcardRepository } from '../../../../src/modules/flashcards/flashcard.repository.js';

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
  const flashcard = {
    id: 7,
    front: "O que é uma classe em POO?'); DROP TABLE flashcards; --",
    back: "É um molde ou modelo abstrato que define como algo deve ser e o que ele pode fazer. Possui atributos e métodos.'); DROP TABLE flashcards; --",
    deckId: 1,
    createdAt: new Date('2026-12-16T21:54:00.000Z'),
  };
  const { pool, calls } = createPool([flashcard]);
  const repository = createFlashcardRepository({ pool });

  const result = await repository.create({
    front: flashcard.front,
    back: flashcard.back,
    deckId: flashcard.deckId,
  });

  assert.equal(result, flashcard);
  assert.equal(calls.length, 1);
  assert.match(calls[0].text, /INSERT INTO flashcards \(front, back, deck_id\)/i);
  assert.match(calls[0].text, /VALUES \(\$1, \$2, \$3\)/i);
  assert.match(calls[0].text, /created_at AS "createdAt"/i);
  assert.match(calls[0].text, /deck_id AS "deckId"/i);
  assert.deepEqual(calls[0].values, [
    flashcard.front,
    flashcard.back,
    flashcard.deckId,
  ]);
  assert.equal(calls[0].text.includes(flashcard.front), false);
  assert.equal(calls[0].text.includes(flashcard.back), false);
});

test('findById uses a parametrized id and returns the matching flashcard', async () => {
  const flashcard = {
    id: 2,
    front: 'O que é uma classe em POO?',
    back: 'É um molde ou modelo abstrato que define como algo deve ser e o que ele pode fazer. Possui atributos e métodos.',
    deckId: 1,
    createAt: new Date('2026-12-17T09:45:00.000Z'),
  };
  const { pool, calls } = createPool([flashcard]);
  const repository = createFlashcardRepository({ pool });

  const result = await repository.findById({ id: flashcard.id });

  assert.equal(result, flashcard);
  assert.equal(calls.length, 1);
  assert.match(calls[0].text, /SELECT[\s\S]+FROM flashcards/i);
  assert.match(calls[0].text, /WHERE id = \$1/i);
  assert.deepEqual(calls[0].values, [flashcard.id]);
  assert.equal(calls[0].text.includes(String(flashcard.id)), false);
});

test('findById returns null when no flashcard matches the id', async () => {
  const { pool, calls } = createPool([]);
  const repository = createFlashcardRepository({ pool });

  const result = await repository.findById({ id: 999 });

  assert.equal(result, null);
  assert.equal(calls.length, 1);
  assert.deepEqual(calls[0].values, [999]);
});

test('findAll returns rows ordered by creation time and id descending', async () => {
  const flashcards = [
    { 
      id: 2,
      front: 'O que é uma classe em POO?',
      back: 'É um molde ou modelo abstrato que define como algo deve ser e o que ele pode fazer. Possui atributos e métodos.',
      deckId: 1
    },
    { 
      id: 1,
      front: 'O que é POO?',
      back: 'Programação Orientada a Objetos é um paradigma que organiza o código em torno de classes e objetos que representam entidades no mundo real.',
      deckId: 1
    },
  ];
  const { pool, calls } = createPool(flashcards);
  const repository = createFlashcardRepository({ pool });

  const result = await repository.findAll();

  assert.equal(result, flashcards);
  assert.equal(calls.length, 1);
  assert.match(calls[0].text, /SELECT[\s\S]+FROM flashcards/i);
  assert.match(calls[0].text, /ORDER BY created_at DESC, id DESC/i);
  assert.equal(calls[0].values, undefined);
});

test('repository propagates database errors', async () => {
  const databaseError = new Error('Database unavailable');
  const repository = createFlashcardRepository({
    pool: {
      async query() {
        throw databaseError;
      },
    },
  });

  await assert.rejects(repository.findAll(), (error) => error === databaseError);
});