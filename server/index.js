import express from 'express';
import cors from 'cors';
import layersRouter from './routes/layers.js';
import featuresRouter from './routes/features.js';
import gbeRouter from './routes/gbe.js';
import errorHandler from './middleware/errorHandler.js';

const app = express();
const PORT = process.env.PORT || 3001;

// Middleware
app.use(cors());
app.use(express.json());

// Health Check
app.get('/api/health', (req, res) => {
  res.json({
    status: 'ok',
    timestamp: new Date().toISOString(),
  });
});

// Routes
app.use('/api/layers', layersRouter);
app.use('/api/features', featuresRouter);
app.use('/api/gbe', gbeRouter);

// Error Handling Middleware
app.use(errorHandler);

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});

export default app;
