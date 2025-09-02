import express from 'express';
import helmet from 'helmet';
import cors from 'cors';
import morgan from 'morgan';

import { productsRouter } from './routes/products.js';
import { connectDatabase } from './config/database.js';

export async function createApp() {
  await connectDatabase();

  const app = express();
  app.use(helmet());
  app.use(cors());
  
  // Ensure proper JSON parsing
  app.use(express.json({ limit: '10mb' }));
  app.use(express.urlencoded({ extended: true, limit: '10mb' }));
  
  app.use(morgan('dev'));

  // Routes
  app.use('/products', productsRouter);

  // Error handling middleware
  app.use((err, _req, res, _next) => {
    console.error('Error:', err);
    res.status(err.status || 500).json({ 
      error: err.message || 'Internal Server Error' 
    });
  });

  // 404 handler
  app.use('*', (req, res) => {
    res.status(404).json({ error: 'Route not found' });
  });

  return app;
}


