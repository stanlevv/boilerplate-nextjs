import express, { Request, Response } from 'express';
import cors from 'cors';
import dotenv from 'dotenv';

dotenv.config();

const app = express();
const PORT = process.env.PORT || 5000;

app.use(cors());
app.use(express.json());

// Health Check Endpoint
app.get('/api/health', (req: Request, res: Response) => {
  res.status(200).json({
    status: 'success',
    message: 'Backend Express API is running smoothly',
    timestamp: new Date().toISOString(),
  });
});

// Example API endpoint
app.get('/api/v1/hello', (req: Request, res: Response) => {
  res.status(200).json({
    message: 'Hello from Backend Express TypeScript API!',
  });
});

app.listen(PORT, () => {
  console.log(`🚀 Server running on http://localhost:${PORT}`);
});
