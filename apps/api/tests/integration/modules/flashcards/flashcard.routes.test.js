import assert from 'node:assert/strict';
import { once } from 'node:events';
import express from 'express';
import { test } from 'node:test';

import errorHandler from '../../../../src/middleware/error-handler.js';
import { createFlashcardService } from '../../../../src/modules/flashcards/flashcard.service.js';
import { createFlashcardRoutes } from '../../../../src/modules/flashcards/flashcard.routes.js';
import { createFlashcardController } from '../../../../src/modules/flashcards/flashcard.controller.js';

function createInMemoryRepository() {
  const flashcards = [];
  let nextId = 1;

  return {
    async create({ front, back, deckId }) {
      const createdAt = new Date('2026-12-19T01:34:32.813Z');
      const flashcard = {
        id: nextId++,
        front,
        back,
        deckId,
        createdAt,
        updatedAt: createdAt,
      };

      flashcards.unshift(flashcard);
      return flashcard;
    },

    async findAll() {
      return flashcards;
    },

    async findByDeckId({ deckId }) {
      return flashcards.filter((flashcard) => flashcard.deckId === deckId);
    },

    async findById({ id }) {
      return flashcards.find((flashcard) => flashcard.id === id) ?? null;
    },

    async update({ front, back, deckId, id }) {
      const flashcardIndex = flashcards.findIndex((flashcard) => flashcard.id === id);

      if (flashcardIndex === -1) {
        return null;
      }

      const updatedFlashcard = {
        ...flashcards[flashcardIndex],
        front,
        back,
        deckId,
        updatedAt: new Date('2026-12-19T01:35:22.185Z'),
      };

      flashcards[flashcardIndex] = updatedFlashcard;
      return updatedFlashcard;
    },

    async delete({ id }) {
      const flashcardIndex = flashcards.findIndex((flashcard) => flashcard.id === id);

      if (flashcardIndex === -1) {
        return null;
      }

      const [deletedFlashcard] = flashcards.splice(flashcardIndex, 1);
      return { id: deletedFlashcard.id };
    },
  };
}

function createApp() {
  const flashcardRepository = createInMemoryRepository();
  const flashcardService = createFlashcardService({ flashcardRepository });
  const flashcardController = createFlashcardController({ flashcardService });
  const flashcardRoutes = createFlashcardRoutes({ flashcardController });
  const app = express();

  app.use(express.json());
  app.use('/api/v1/flashcards', flashcardRoutes);
  app.use(errorHandler);

  return app;
}

async function createFlashcardThroughApi(baseUrl, deckId = 4) {
  const response = await fetch(baseUrl, {
    method: 'POST',
    headers: { 'content-type': 'application/json' },
    body: JSON.stringify({
      front: 'O que é uma API?',
      back: 'Interface de programação de aplicações é um conjunto de regras que permite que dois softwares conversem entre si sem precisar saber como o outro foi construído por dentro.',
      deckId
    }),
  });

  assert.equal(response.status, 201);
  return response.json();
}

async function startServer(t, app) {
  const server = app.listen(0, '127.0.0.1');
  await once(server, 'listening');

  t.after(
    () =>
      new Promise((resolve, reject) => {
        server.close((error) => {
          if (error) {
            reject(error);
            return;
          }

          resolve();
        });
      })
  );

  const { port } = server.address();
  return `http://127.0.0.1:${port}/api/v1/flashcards`;
}

test('POST creates a flashcard and GET lists it through the HTTP routes', async (t) => {
  const baseUrl = await startServer(t, createApp());

  const createResponse = await fetch(baseUrl, {
    method: 'POST',
    headers: { 'content-type': 'application/json' },
    body: JSON.stringify({
      front: ' O que é POO? ',
      back: ' Programação Orientada a Objetos é um paradigma que organiza o código em torno de classes e objetos que representam entidades no mundo real. ',
      deckId: 1
    }),
  });

  assert.equal(createResponse.status, 201);
  const createFlashcard = await createResponse.json();
  assert.deepEqual(createFlashcard, {
    id: 1,
    front: 'O que é POO?',
    back: 'Programação Orientada a Objetos é um paradigma que organiza o código em torno de classes e objetos que representam entidades no mundo real.',
    deckId: 1,
    createdAt: '2026-12-19T01:34:32.813Z',
    updatedAt: '2026-12-19T01:34:32.813Z',
  });

  const listResponse = await fetch(baseUrl);

  assert.equal(listResponse.status, 200);
  assert.deepEqual(await listResponse.json(), [createFlashcard]);
});

test('GET filters flashcards by the deckId query parameter', async (t) => {
  const baseUrl = await startServer(t, createApp());
  const flashcardFromDeckFour = await createFlashcardThroughApi(baseUrl, 4);
  await createFlashcardThroughApi(baseUrl, 8);

  const response = await fetch(`${baseUrl}?deckId=4`);

  assert.equal(response.status, 200);
  assert.deepEqual(await response.json(), [flashcardFromDeckFour]);
});

test('GET returns an empty list when no flashcards match the deckId query parameter', async (t) => {
  const baseUrl = await startServer(t, createApp());
  await createFlashcardThroughApi(baseUrl, 4);

  const response = await fetch(`${baseUrl}?deckId=8`);

  assert.equal(response.status, 200);
  assert.deepEqual(await response.json(), []);
});

test('GET returns a validation error for an invalid deckId query parameter', async (t) => {
  const baseUrl = await startServer(t, createApp());

  const response = await fetch(`${baseUrl}?deckId=abc`);

  assert.equal(response.status, 400);
  assert.deepEqual(await response.json(), {
    error: 'Invalid deckId for flashcards.',
    details: { deckId: 'deckId must be a positive integer.' },
  });
});

test('POST returns a validation error for an invalid flashcard', async (t) => {
  const baseUrl = await startServer(t, createApp());

  const response = await fetch(baseUrl, {
    method: 'POST',
    headers: { 'content-type': 'application/json' },
    body: JSON.stringify({
      front: 'O que é POO?',
      back: ' ',
      deckId: 1,
    }),
  });

  assert.equal(response.status, 400);
  assert.deepEqual(await response.json(), {
    error: 'Invalid data from flashcard.',
    details: { back: 'back is required.' },
  });
});

test('PUT updates a flashcard through the HTTP routes', async (t) => {
  const baseUrl = await startServer(t, createApp());
  const createdFlashcard = await createFlashcardThroughApi(baseUrl);

  const updateResponse = await fetch(`${baseUrl}/${createdFlashcard.id}`, {
    method: 'PUT',
    headers: { 'content-type': 'application/json' },
    body: JSON.stringify({
      front: ' O que é uma API? ',
      back: ' Interface de programação de aplicações é um conjunto de regras que permite que dois softwares conversem entre si sem precisar saber como o outro foi construído por dentro. ',
      deckId: 4
    }),
  });

  assert.equal(updateResponse.status, 200);
  const updatedFlashcard = await updateResponse.json();
  assert.deepEqual(updatedFlashcard, {
    id: createdFlashcard.id,
    front: 'O que é uma API?',
    back: 'Interface de programação de aplicações é um conjunto de regras que permite que dois softwares conversem entre si sem precisar saber como o outro foi construído por dentro.',
    deckId: 4,
    createdAt: '2026-12-19T01:34:32.813Z',
    updatedAt: '2026-12-19T01:35:22.185Z',
  });

  const findResponse = await fetch(`${baseUrl}/${createdFlashcard.id}`);

  assert.equal(findResponse.status, 200);
  assert.deepEqual(await findResponse.json(), updatedFlashcard);
});

test('GET returns a flashcard by id through the HTTP routes', async (t) => {
  const baseUrl = await startServer(t, createApp());
  const createdFlashcard = await createFlashcardThroughApi(baseUrl);

  const response = await fetch(`${baseUrl}/${createdFlashcard.id}`);

  assert.equal(response.status, 200);
  assert.deepEqual(await response.json(), createdFlashcard);
});

test('GET returns a validation error for a malformed flashcard id', async (t) => {
  const baseUrl = await startServer(t, createApp());

  const response = await fetch(`${baseUrl}/abc`);

  assert.equal(response.status, 400);
  assert.deepEqual(await response.json(), {
    error: 'Invalid id for flashcard.',
    details: { id: 'id must be a positive integer.' },
  });
});

test('GET returns 404 when the flashcard does not exist', async (t) => {
  const baseUrl = await startServer(t, createApp());

  const response = await fetch(`${baseUrl}/999`);

  assert.equal(response.status, 404);
  assert.deepEqual(await response.json(), { error: 'Flashcard not found.' });
});

test('PUT returns a validation error for invalid flashcard data', async (t) => {
  const baseUrl = await startServer(t, createApp());

  const response = await fetch(`${baseUrl}/1`, {
    method: 'PUT',
    headers: { 'content-type': 'application/json' },
    body: JSON.stringify({ front: ' ', back: 'Answer', deckId: 1 }),
  });

  assert.equal(response.status, 400);
  assert.deepEqual(await response.json(), {
    error: 'Invalid data for flashcard update.',
    details: { front: 'front is required.' },
  });
});

test('PUT returns an invalid-id error for a malformed flashcard id', async (t) => {
  const baseUrl = await startServer(t, createApp());

  const response = await fetch(`${baseUrl}/abc`, {
    method: 'PUT',
    headers: { 'content-type': 'application/json' },
    body: JSON.stringify({ front: 'Question', back: 'Answer', deckId: 1 }),
  });

  assert.equal(response.status, 400);
  assert.deepEqual(await response.json(), {
    error: 'Invalid id for flashcard.',
    details: { id: 'id must be a positive integer.' },
  });
});

test('PUT returns 404 when the flashcard does not exist', async (t) => {
  const baseUrl = await startServer(t, createApp());

  const response = await fetch(`${baseUrl}/999`, {
    method: 'PUT',
    headers: { 'content-type': 'application/json' },
    body: JSON.stringify({ front: 'Question', back: 'Answer', deckId: 1 }),
  });

  assert.equal(response.status, 404);
  assert.deepEqual(await response.json(), { error: 'Flashcard not found.' });
});

test('DELETE removes a flashcard through the HTTP routes', async (t) => {
  const baseUrl = await startServer(t, createApp());
  const createdFlashcard = await createFlashcardThroughApi(baseUrl);

  const deleteResponse = await fetch(`${baseUrl}/${createdFlashcard.id}`, {
    method: 'DELETE',
  });

  assert.equal(deleteResponse.status, 204);
  assert.equal(await deleteResponse.text(), '');

  const findResponse = await fetch(`${baseUrl}/${createdFlashcard.id}`);

  assert.equal(findResponse.status, 404);
  assert.deepEqual(await findResponse.json(), { error: 'Flashcard not found.' });
});

test('DELETE returns an invalid-id error for a malformed flashcard id', async (t) => {
  const baseUrl = await startServer(t, createApp());

  const response = await fetch(`${baseUrl}/abc`, { method: 'DELETE' });

  assert.equal(response.status, 400);
  assert.deepEqual(await response.json(), {
    error: 'Invalid id for flashcard.',
    details: { id: 'id must be a positive integer.' },
  });
});

test('DELETE returns 404 when the flashcard does not exist', async (t) => {
  const baseUrl = await startServer(t, createApp());

  const response = await fetch(`${baseUrl}/999`, { method: 'DELETE' });

  assert.equal(response.status, 404);
  assert.deepEqual(await response.json(), { error: 'Flashcard not found.' });
});
