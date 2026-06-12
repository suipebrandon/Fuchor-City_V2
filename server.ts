import express from 'express';
import path from 'path';
import { fileURLToPath } from 'url';
import { createServer as createViteServer } from 'vite';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

async function startServer() {
  const app = express();
  const PORT = process.env.PORT ? parseInt(process.env.PORT, 10) : 3000;

  app.use(express.json());

  // In-memory store for MVP since TiDB/MySQL isn't available
  const bookings = [
    { id: 1, guestName: 'Mr. Nfor', checkIn: '2026-06-01', checkOut: '2026-06-05', status: 'confirmed', totalFCFA: 140000 },
    { id: 2, guestName: 'Ms. Amina', checkIn: '2026-07-15', checkOut: '2026-07-20', status: 'pending', totalFCFA: 175000 }
  ];

  // API Routes
  app.get('/api/health', (req, res) => {
    res.json({ status: 'ok', message: 'Fuchor City Guest House API is running' });
  });

  app.get('/api/bookings', (req, res) => {
    res.json(bookings);
  });

  app.post('/api/bookings', (req, res) => {
    const { guestName, checkIn, checkOut, amount } = req.body;
    const newBooking = {
      id: bookings.length + 1,
      guestName,
      checkIn,
      checkOut,
      status: 'pending',
      totalFCFA: amount
    };
    bookings.push(newBooking);
    res.status(201).json(newBooking);
  });

  // Vite middleware for development
  if (process.env.NODE_ENV !== 'production') {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    // Production serving
    const distPath = path.join(process.cwd(), 'dist');
    app.use(express.static(distPath));
    app.get('*', (req, res) => {
      res.sendFile(path.join(distPath, 'index.html'));
    });
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`Server running on port ${PORT}`);
  });
}

startServer();
