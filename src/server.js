// src/server.js
import express from 'express';
import mongoose from 'mongoose';
import morgan from 'morgan';
import cors from 'cors';

import taskRoutes from './routes/task.routes.js';
import authRoutes from './routes/auth.routes.js';

const app = express();

// CORS
const FRONTEND_URLS = [
  'http://localhost:5173',
  'https://todo-pwa-front-ftp.vercel.app'
];

app.use(cors({
  origin: FRONTEND_URLS,
  credentials: true,
  methods: ["GET", "POST", "PUT", "DELETE"]
}));

app.use(express.json());
app.use(morgan('dev'));

// Rutas
app.get('/', (req, res) => res.json({ ok: true, name: 'todo-pwa-api' }));
app.use('/api/tasks', taskRoutes);
app.use('/api/auth', authRoutes);

// Conexión a MongoDB (solo si no está conectada)
if (mongoose.connection.readyState === 0) {
  if (!process.env.MONGO_URI) {
    console.error("ERROR: MONGO_URI no definido");
    process.exit(1);
  }

  mongoose
    .connect(process.env.MONGO_URI)
    .then(() => console.log("Conectado a MongoDB en Vercel"))
    .catch(err => console.error("Error al conectar a MongoDB:", err));
}

export default app; // Vercel usará esto como handler
