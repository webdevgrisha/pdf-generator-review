import express, { Request, Response } from 'express';
import { authRouter, emailSendRouter, pdfRouter } from './routes/index.js';
import { authenticateToken } from './middleware/auth/index.js';
import cookieParser from 'cookie-parser';
import { globalErrorHandler } from './middleware/errors/index.js';
// import cors from 'cors';

const app = express();

// app.use(cors({
//   origin: 'http://localhost:5173',
//   methods: ['GET', 'POST', 'PUT', 'DELETE', 'OPTIONS'],
//   allowedHeaders: ['Content-Type', 'Authorization'],
//   credentials: true
// }));

app.set('trust proxy', 1);
app.use(express.json({ limit: '10mb' }));
app.use(cookieParser());
app.use(authenticateToken);

app.use('/not-found', authRouter);
app.use('/pdf-generator', pdfRouter);
app.use('/email-send', emailSendRouter);

app.use(globalErrorHandler)

app.use((req: Request, res: Response) => {
  res.redirect(303, '/not-found');
});

export { app };
