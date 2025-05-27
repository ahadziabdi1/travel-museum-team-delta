import express from 'express';
import bodyParser from 'body-parser';
import cookieParser from 'cookie-parser';
import cors from 'cors';
import helmet from 'helmet';
import compression from 'compression';
import passport from 'passport';
import session from 'express-session';
import dotenv from 'dotenv';
import pgSession from 'connect-pg-simple';
import { Pool } from 'pg';

dotenv.config();

import './utils/passport.js';

import userRoutes from './routes/userRoutes.js';
import paintingsRoutes from './routes/paintingsRoutes.js';
import exhibitionRoutes from './routes/exhibitionsRoutes.js';
import museumRoutes from './routes/museumRoutes.js';
import reviewRoutes from './routes/reviewsRoutes.js';
import artistRoutes from './routes/artistsRoutes.js';
import statisticsRoutes from './routes/statisticsRoutes.js';
import authRoutes from './routes/authRoutes.js';
import favoritesRoutes from './routes/favoritesRoutes.js';
import paintingStatusRoutes from './routes/paintingStatusRoutes.js';
import curatorRoutes from './routes/curatorRoutes.js';
import notificationRoutes from './routes/notificationsRoutes.js';

const app = express();

// ─────────────────────────────────────────────
// ✅ PostgreSQL-backed session middleware setup
// ─────────────────────────────────────────────
const PgSession = pgSession(session);

const pgPool = new Pool({
  connectionString: process.env.DATABASE_URL,
  ssl: { rejectUnauthorized: false }, // For Neon and managed DBs
});

app.use(
  session({
    store: new PgSession({
      pool: pgPool,
      tableName: 'user_sessions', // optional, defaults to "session"
    }),
    secret: process.env.SESSION_SECRET,
    resave: false,
    saveUninitialized: false,
    cookie: {
      secure: false, // true in production behind HTTPS
      maxAge: 24 * 60 * 60 * 1000, // 1 day
      sameSite: 'lax',
    },
  })
);

// ─────────────────────────────
// 🔐 Passport session handling
// ─────────────────────────────
app.use(passport.initialize());
app.use(passport.session());

// ─────────────────────────────
// 🌐 CORS and other middleware
// ─────────────────────────────
app.use(
  cors({
    origin: 'http://localhost:3000',
    credentials: true,
  })
);
app.use(bodyParser.json());
app.use(bodyParser.urlencoded({ extended: true }));
app.use(cookieParser());
app.use(
  helmet({
    crossOriginResourcePolicy: { policy: 'cross-origin' },
  })
);
app.use(compression());
app.use(express.json());
app.use('/uploads', express.static('uploads'));

// ─────────────────────────────
// 🌐 Socket.IO injection
// ─────────────────────────────
let ioInstance = null;
app.use((req, res, next) => {
  if (ioInstance) {
    req.io = ioInstance;
  }
  next();
});

// ─────────────────────────────
// 🚀 API Routes
// ─────────────────────────────
app.use('/api/users', userRoutes);
app.use('/api/paintings', paintingsRoutes);
app.use('/api/exhibitions', exhibitionRoutes);
app.use('/api/museums', museumRoutes);
app.use('/api/reviews', reviewRoutes);
app.use('/api/artists', artistRoutes);
app.use('/api/statistics', statisticsRoutes);
app.use('/api/auth', authRoutes); // corrected path
app.use('/api/favorites', favoritesRoutes);
app.use('/api/painting_status', paintingStatusRoutes);
app.use('/api/curators', curatorRoutes);
app.use('/api/notifications', notificationRoutes);

app.get('/', (req, res) => {
  res.send('API is working');
});

// 🔄 Socket.IO setter for index.js
export const setSocketIO = (io) => {
  ioInstance = io;
};

export default app;
