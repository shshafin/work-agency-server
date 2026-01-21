import express, { Application, Request, Response } from 'express';
import cors from 'cors';
import globalErrorHandler from './app/middlewares/globalErrorHandler';
import notFound from './app/middlewares/notFound';
import router from './app/routes';

const app: Application = express();

// Parsers
app.use(express.json());
app.use(
  cors({
    origin: ['http://localhost:3000'], // তোর ফ্রন্টএন্ড পোর্ট
    credentials: true,
  }),
);

// Application Routes
app.use('/api/v1', router);

// Root Route (Checking server status)
app.get('/', (req: Request, res: Response) => {
  res.status(200).json({
    success: true,
    message: 'Welcome to Work-Supply API Services',
  });
});

// Global Error Handler (তোর ওই ৩-প্যারামিটার লজিকসহ)
app.use(globalErrorHandler);

// Not Found Route
app.use(notFound);

export default app;
