import express from 'express';
import healthRoutes from './modules/health/health.routes.js';
import errorHandler from './middleware/error-handler.js';

const app = express();

app.use(express.json());
app.use('/api/v1', healthRoutes);
app.use(errorHandler);

export default app;