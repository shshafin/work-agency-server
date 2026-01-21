/* eslint-disable no-console */
import { Server } from 'http';
import mongoose from 'mongoose';
import app from './app';
import config from './app/config';
import seedSuperAdmin from './app/DB';

let server: Server;

async function main() {
  try {
    await mongoose.connect(config.db_url as string);
    console.log('✅ Database connected successfully');

    await seedSuperAdmin();

    server = app.listen(config.port, () => {
      console.log(`🚀 Server is running on port ${config.port}`);
    });
  } catch (err) {
    console.error('❌ Database connection failed:', err);
    process.exit(1);
  }
}

main();

// Unhandled Rejections (e.g., failed database connection after startup)
process.on('unhandledRejection', (err) => {
  console.log(`😈 unhandledRejection detected, shutting down...`, err);
  if (server) {
    server.close(() => {
      process.exit(1);
    });
  } else {
    process.exit(1);
  }
});

// Uncaught Exceptions (e.g., referencing a variable that doesn't exist)
process.on('uncaughtException', (err) => {
  console.log(`😈 uncaughtException detected, shutting down...`, err);
  process.exit(1);
});
