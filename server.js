import express from 'express';
import dotenv from 'dotenv';
import cors from 'cors';
import morgan from 'morgan';
import connectDB from './src/config/db.js';
import authRoutes from './src/routes/auth.js';
import bikeRoutes from './src/routes/bikes.js';

dotenv.config();
const app = express();

// DB
connectDB();

// Middleware
app.use(express.json({limit: '2mb'}));
app.use(morgan('dev'));

const allowedOrigin = process.env.CLIENT_ORIGIN || 'http://localhost:5173';
app.use(cors({
  origin: allowedOrigin,
  credentials: true,
}));

app.get('/', (req, res) => {
  res.json({ ok: true, message: 'Mini Vutto API' });
});

app.use('/auth', authRoutes);
app.use('/bikes', bikeRoutes);

const PORT = process.env.PORT || 5002;
app.listen(PORT, () => console.log(`Server running on port ${PORT}`));