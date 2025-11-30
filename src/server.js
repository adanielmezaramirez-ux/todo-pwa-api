import 'dotenv/config';
import express from 'express';
import mongoose from 'mongoose';
import morgan from 'morgan';
import cors from 'cors';

import taskRoutes from './routes/task.routes.js';
import authRoutes from './routes/auth.routes.js';

// Crear la aplicación express
const app = express();

// URLs permitidas para CORS
const FRONTEND_URLS = [
  'http://localhost:5173', // desarrollo local
  'https://todo-pwa-front-ftp.vercel.app' // producción en Vercel
];

app.use(cors({
  origin: FRONTEND_URLS,
  methods: ["GET", "POST", "PUT", "DELETE"],
  credentials: true
}));

app.use(express.json());
app.use(morgan('dev'));

// Rutas
app.get('/', (req, res) => res.json({ ok: true, name: 'todo-pwa-api' }));
app.use('/api/tasks', taskRoutes);
app.use('/api/auth', authRoutes);

// Variables de entorno
const { PORT = 4000, MONGO_URI } = process.env;

// Validación importante
if (!MONGO_URI) {
  console.error("ERROR: MONGO_URI no está definido en el archivo .env");
  process.exit(1);
}

console.log("Usando URI MongoDB:", MONGO_URI); // Debug opcional

// Conexión a MongoDB
mongoose.connect(MONGO_URI)
  .then(() => {
    app.listen(PORT, () => console.log(`Servidor iniciado en puerto ${PORT}`));
    console.log("Conectado a MongoDB correctamente");
  })
  .catch(err => {
    console.error(" Error al conectar a la base de datos", err);
    process.exit(1);
  });

export default app;
