import express from 'express';
import pool from './db/pool.js';
import { readFileSync } from 'node:fs';
import { Scalar } from '@scalar/express-api-reference';

import { createApiRoutes } from './routes/index.js';

import healthRoutes from './modules/health/health.routes.js';

import { createDeckRepository } from './modules/decks/deck.repository.js';
import { createDeckService } from './modules/decks/deck.service.js';
import { createDeckController } from './modules/decks/deck.controller.js';
import { createDeckRoutes } from './modules/decks/deck.routes.js';

import { createFlashcardRepository } from './modules/flashcards/flashcard.repository.js';
import { createFlashcardService } from './modules/flashcards/flashcard.service.js';
import { createFlashcardController } from './modules/flashcards/flashcard.controller.js';
import { createFlashcardRoutes } from './modules/flashcards/flashcard.routes.js';

import errorHandler from './middleware/error-handler.js';

const app = express();

const openApiDocument = readFileSync(
  new URL('../openapi.yaml', import.meta.url),
  'utf-8'
);

const deckRepository = createDeckRepository({ pool });
const deckService = createDeckService({ deckRepository });
const deckController = createDeckController({ deckService });
const deckRoutes = createDeckRoutes({ deckController });

const flashcardRepository = createFlashcardRepository({ pool });
const flashcardService = createFlashcardService({ flashcardRepository });
const flashcardController = createFlashcardController({ flashcardService });
const flashcardRoutes = createFlashcardRoutes({ flashcardController });

const apiRoutes = createApiRoutes({ healthRoutes, deckRoutes, flashcardRoutes });

app.use(express.json());
app.use('/api/v1', apiRoutes);
app.use('/docs', Scalar({ content: openApiDocument }));
app.use(errorHandler);

export default app;