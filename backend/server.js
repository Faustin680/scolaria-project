import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';

dotenv.config();

const app = express();
const port = process.env.PORT || 5000;

// Middleware
app.use(cors());
app.use(express.json());

// Health check
app.get('/health', (req, res) => {
  res.json({ status: 'ok', timestamp: new Date() });
});

// Placeholder API routes
app.get('/api', (req, res) => {
  res.json({ message: 'Scolaria API v1' });
});

app.listen(port, () => {
  console.log(`Backend running on port ${port}`);
});
