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
    async create({ name, description, subject }) {
      const createdAt = new Date('2026-12-15T12:00:00.000Z');
      const deck = {
        id: nextId++,
        name,
        description,
        subject,
        createdAt,
        updatedAt: createdAt,
      };

      decks.unshift(deck);
      return deck;
    },

    async findAll() {
      return decks;
    },

    async findById({ id }) {
      return decks.find((deck) => deck.id === id) ?? null;
    },

    async update({ name, description, subject, id }) {
      const deckIndex = decks.findIndex((deck) => deck.id === id);

      if (deckIndex === -1) {
        return null;
      }

      const updatedDeck = {
        ...decks[deckIndex],
        name,
        description,
        subject,
        updatedAt: new Date('2026-12-16T12:00:00.000Z'),
      };

      decks[deckIndex] = updatedDeck;
      return updatedDeck;
    },

    async delete({ id }) {
      const deckIndex = decks.findIndex((deck) => deck.id === id);

      if (deckIndex === -1) {
        return null;
      }

      const [deletedDeck] = decks.splice(deckIndex, 1);
      return { id: deletedDeck.id };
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

async function createDeckThroughApi(baseUrl) {
  const response = await fetch(baseUrl, {
    method: 'POST',
    headers: { 'content-type': 'application/json' },
    body: JSON.stringify({
      name: 'Biology',
      description: 'Cell basics',
      subject: 'Biology',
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
      subject: '  Matemática  ',
    }),
  });

  assert.equal(createResponse.status, 201);
  const createdDeck = await createResponse.json();
  assert.deepEqual(createdDeck, {
    id: 1,
    name: 'Biology',
    description: 'Cell basics',
    subject: 'MATEMATICA',
    createdAt: '2026-12-15T12:00:00.000Z',
    updatedAt: '2026-12-15T12:00:00.000Z',
  });

  const listResponse = await fetch(baseUrl);

  assert.equal(listResponse.status, 200);
  assert.deepEqual(await listResponse.json(), [createdDeck]);
});

test('POST returns a validation error when subject is blank', async (t) => {
  const baseUrl = await startServer(t, createApp());

  const response = await fetch(baseUrl, {
    method: 'POST',
    headers: { 'content-type': 'application/json' },
    body: JSON.stringify({ name: 'Biology', subject: '   ' }),
  });

  assert.equal(response.status, 400);
  assert.deepEqual(await response.json(), {
    error: 'Invalid data from deck.',
    details: { subject: 'subject is required.' },
  });
});

test('PUT updates a deck through the HTTP routes', async (t) => {
  const baseUrl = await startServer(t, createApp());
  const createdDeck = await createDeckThroughApi(baseUrl);

  const updateResponse = await fetch(`${baseUrl}/${createdDeck.id}`, {
    method: 'PUT',
    headers: { 'content-type': 'application/json' },
    body: JSON.stringify({
      name: '  Chemistry  ',
      description: '  Atomic structure  ',
      subject: '  Química  ',
    }),
  });

  assert.equal(updateResponse.status, 200);
  const updatedDeck = await updateResponse.json();
  assert.deepEqual(updatedDeck, {
    id: createdDeck.id,
    name: 'Chemistry',
    description: 'Atomic structure',
    subject: 'QUIMICA',
    createdAt: '2026-12-15T12:00:00.000Z',
    updatedAt: '2026-12-16T12:00:00.000Z',
  });

  const findResponse = await fetch(`${baseUrl}/${createdDeck.id}`);

  assert.equal(findResponse.status, 200);
  assert.deepEqual(await findResponse.json(), updatedDeck);
});

test('PUT returns a validation error for invalid update data', async (t) => {
  const baseUrl = await startServer(t, createApp());

  const response = await fetch(`${baseUrl}/1`, {
    method: 'PUT',
    headers: { 'content-type': 'application/json' },
    body: JSON.stringify({
      name: '   ',
      description: 'Cell basics',
      subject: 'Biology',
    }),
  });

  assert.equal(response.status, 400);
  assert.deepEqual(await response.json(), {
    error: 'Invalid data for deck update.',
    details: { name: 'name is required.' },
  });
});

test('PUT returns an invalid-id error for a malformed id', async (t) => {
  const baseUrl = await startServer(t, createApp());

  const response = await fetch(`${baseUrl}/abc`, {
    method: 'PUT',
    headers: { 'content-type': 'application/json' },
    body: JSON.stringify({
      name: 'Biology',
      description: null,
      subject: 'Biology',
    }),
  });

  assert.equal(response.status, 400);
  assert.deepEqual(await response.json(), {
    error: 'Invalid id for deck.',
    details: { id: 'id must be a positive integer.' },
  });
});

test('PUT returns 404 when the deck does not exist', async (t) => {
  const baseUrl = await startServer(t, createApp());

  const response = await fetch(`${baseUrl}/999`, {
    method: 'PUT',
    headers: { 'content-type': 'application/json' },
    body: JSON.stringify({
      name: 'Biology',
      description: null,
      subject: 'Biology',
    }),
  });

  assert.equal(response.status, 404);
  assert.deepEqual(await response.json(), { error: 'Deck not found.' });
});

test('DELETE removes a deck through the HTTP routes', async (t) => {
  const baseUrl = await startServer(t, createApp());
  const createdDeck = await createDeckThroughApi(baseUrl);

  const deleteResponse = await fetch(`${baseUrl}/${createdDeck.id}`, {
    method: 'DELETE',
  });

  assert.equal(deleteResponse.status, 204);
  assert.equal(await deleteResponse.text(), '');

  const findResponse = await fetch(`${baseUrl}/${createdDeck.id}`);

  assert.equal(findResponse.status, 404);
  assert.deepEqual(await findResponse.json(), { error: 'Deck not found.' });
});

test('DELETE returns an invalid-id error for a malformed id', async (t) => {
  const baseUrl = await startServer(t, createApp());

  const response = await fetch(`${baseUrl}/abc`, { method: 'DELETE' });

  assert.equal(response.status, 400);
  assert.deepEqual(await response.json(), {
    error: 'Invalid id for deck.',
    details: { id: 'id must be a positive integer.' },
  });
});

test('DELETE returns 404 when the deck does not exist', async (t) => {
  const baseUrl = await startServer(t, createApp());

  const response = await fetch(`${baseUrl}/999`, { method: 'DELETE' });

  assert.equal(response.status, 404);
  assert.deepEqual(await response.json(), { error: 'Deck not found.' });
});
