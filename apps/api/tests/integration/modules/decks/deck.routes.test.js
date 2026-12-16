import assert from 'node:assert/strict';
import { once } from 'node:events';
import express from 'express';
import { test } from 'node:test';

import errorHandler from '../../../../src/middleware/error-handler.js';
import { createDeckController } from '../../../../src/modules/decks/deck.controller.js';
import { createDeckRoutes } from '../../../../src/modules/decks/deck.routes.js';
import { createDeckService } from '../../../../src/modules/decks/deck.service.js';

function createInMemoryRepository() {
  const decks = [];
  let nextId = 1;

  return {
    async create({ name, description }) {
      const deck = {
        id: nextId++,
        name,
        description,
        createdAt: new Date('2026-12-15T12:00:00.000Z'),
      };

      decks.unshift(deck);
      return deck;
    },

    async findAll() {
      return decks;
    },
  };
}

function createApp() {
  const deckRepository = createInMemoryRepository();
  const deckService = createDeckService({ deckRepository });
  const deckController = createDeckController({ deckService });
  const deckRoutes = createDeckRoutes({ deckController });
  const app = express();

  app.use(express.json());
  app.use('/api/v1/decks', deckRoutes);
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
  return `http://127.0.0.1:${port}/api/v1/decks`;
}

test('POST creates a deck and GET lists it through the HTTP routes', async (t) => {
  const baseUrl = await startServer(t, createApp());

  const createResponse = await fetch(baseUrl, {
    method: 'POST',
    headers: { 'content-type': 'application/json' },
    body: JSON.stringify({
      name: '  Biology  ',
      description: ' Cell basics ',
    }),
  });

  assert.equal(createResponse.status, 201);
  const createdDeck = await createResponse.json();
  assert.deepEqual(createdDeck, {
    id: 1,
    name: 'Biology',
    description: 'Cell basics',
    createdAt: '2026-12-15T12:00:00.000Z',
  });

  const listResponse = await fetch(baseUrl);

  assert.equal(listResponse.status, 200);
  assert.deepEqual(await listResponse.json(), [createdDeck]);
});

test('POST returns a validation error for an invalid deck', async (t) => {
  const baseUrl = await startServer(t, createApp());

  const response = await fetch(baseUrl, {
    method: 'POST',
    headers: { 'content-type': 'application/json' },
    body: JSON.stringify({ name: '   ' }),
  });

  assert.equal(response.status, 400);
  assert.deepEqual(await response.json(), {
    error: 'Invalid data from deck.',
    details: { name: 'The name is required.' },
  });
});
