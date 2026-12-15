import express from 'express';
import { readFileSync } from 'node:fs';
import { Scalar } from '@scalar/express-api-reference';

import healthRoutes from './modules/health/health.routes.js';
import errorHandler from './middleware/error-handler.js';

const app = express();

const openApiDocument = readFileSync(
  new URL('../openapi.yaml', import.meta.url),
  'utf-8'
);

app.use(express.json());
app.use('/api/v1', healthRoutes);
app.use('/docs', Scalar({ content: openApiDocument }));
app.use(errorHandler);

export default app;