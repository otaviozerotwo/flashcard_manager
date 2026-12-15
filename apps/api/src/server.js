import app from './app.js';
import pool from './db/pool.js';

const PORT = process.env.PORT || 3000;

const server = app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});

async function shutdown(signal) {
  console.log(`${signal} received, shutting down server...`);
  
  server.close(async (err) => {
    if (err) {
      console.error('Error on closing HTTP server:', err);
      process.exit(1);
    }
    console.log('HTTP server closed.');
    
    try {
      await pool.end();
      console.log('PostgreSQL pool closed succesfully.');
      process.exit(0);
    } catch (dbErr) {
      console.error('Error on closing PostgreSQL pool:', dbErr);
      process.exit(1);
    }
  });
}

process.on('SIGTERM', () => shutdown('SIGTERM'));
process.on('SIGINT', () => shutdown('SIGINT'));