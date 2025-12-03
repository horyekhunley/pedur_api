import express from 'express';
import dotenv from 'dotenv';

import { connectDB, disconnectDB } from './config/db.js';

dotenv.config();
connectDB();

// routes
import movieRoutes from './routes/movie_routes.js'
import authRoutes from './routes/auth_routes.js'

const app = express();
const port = process.env.PORT || 3000;

app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// mount routes
app.use('/api/v1/', movieRoutes);
app.use('/api/v1/', authRoutes);

// error handling middleware
// unhandled rejection handling middleware
process.on("unhandledRejection", (err) => {
  console.error("Unhandled rejection", err)
  server.close(async () => {
    await disconnectDB();
    process.exit(1);
  })
})
// uncaught exception handling middleware
process.on("uncaughtException", (err) => {
  console.error("Uncaught Exception", err)
  server.close(async () => {
    await disconnectDB();
    process.exit(1);
  })
})

// graceful shutdown
process.on("SIGTERM", async () => {
  console.log("SIGTERM received, shutting down gracefully")
  server.close(async () => {
    await disconnectDB();
    process.exit(0);
  })
})

const server = app.listen(port, () => {
  console.log(`Server is running on port ${port}`);
});