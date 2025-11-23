import express, { Request, Response } from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
import { optimizePrompt } from './services/optimizerService';

dotenv.config();

const app = express();
const PORT = process.env.PORT || 3001;

// Middleware
app.use(cors());
app.use(express.json());

// Health check
app.get('/', (req: Request, res: Response) => {
  res.send('PromptBoost AI API is running.');
});

// Main Optimization Endpoint
app.post('/api/optimize-prompt', async (req: Request, res: Response) => {
  try {
    const payload = req.body;
    
    // Basic validation
    if (!payload.originalPrompt) {
      return res.status(400).json({ message: "originalPrompt is required" });
    }

    const result = await optimizePrompt(payload);
    res.json(result);

  } catch (error: any) {
    console.error("Controller Error:", error);
    res.status(500).json({ 
      message: "Failed to process request", 
      details: error.message 
    });
  }
});

// Start Server
app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});