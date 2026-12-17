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
      const flashcard = {
        id: nextId++,
        front,
        back,
        deckId,
        createdAt: new Date('2026-12-17T10:00:00.000Z'),
      };

      flashcards.unshift(flashcard);
      return flashcard;
    },

    async findAll() {
      return flashcards;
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
    createdAt: '2026-12-17T10:00:00.000Z'
  });

  const listResponse = await fetch(baseUrl);

  assert.equal(listResponse.status, 200);
  assert.deepEqual(await listResponse.json(), [createFlashcard]);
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