import http from 'http';
import dotenv from 'dotenv';

import { createApp } from './app.js';

dotenv.config();

const port = process.env.PORT || 8080;

async function startServer() {
  try {
    const app = await createApp();
    const server = http.createServer(app);

    server.listen(port, () => {
      // eslint-disable-next-line no-console
      console.log(`Server listening on http://localhost:${port}`);
    });
  } catch (error) {
    console.error('Failed to start server:', error);
    process.exit(1);
  }
}

startServer();


