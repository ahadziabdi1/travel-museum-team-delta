import express from 'express';
import bodyParser from 'body-parser';
import cookieParser from 'cookie-parser';
import cors from 'cors';
import helmet from 'helmet';
import compression from 'compression';
import passport from 'passport';
import session from 'express-session';
import dotenv from 'dotenv';
dotenv.config();
import './utils/passport.js';
import userRoutes from './routes/userRoutes.js';
import paintingsRoutes from './routes/paintingsRoutes.js';
import exhibitionRoutes from './routes/exhibitionsRoutes.js';
import museumRoutes from './routes/museumRoutes.js';
import reviewRoutes from './routes/reviewsRoutes.js';
import artistRoutes from './routes/artistsRoutes.js';
import statisticsRoutes from './routes/statisticsRoutes.js'
import authRoutes from './routes/authRoutes.js';
import favoritesRoutes from './routes/favoritesRoutes.js';
import paintingStatusRoutes from './routes/paintingStatusRoutes.js';
import curatorRoutes from './routes/curatorRoutes.js';
import notificationRoutes from './routes/notificationsRoutes.js';

const app = express();

// Google Auth 
app.use(session({
  secret: process.env.SESSION_SECRET,
  resave: false,
  saveUninitialized: false,
  cookie: {
    secure: false,
    maxAge: 24 * 60 * 60 * 1000, // 1 day
  },
}));

// Passport middleware
app.use(passport.initialize());
app.use(passport.session());

app.use(cors({
  origin: 'http://localhost:3000',
  credentials: true
}));

// Middlewares
app.use(bodyParser.json());
app.use(bodyParser.urlencoded({ extended: true }));
app.use(cookieParser());
app.use(
  helmet({
    crossOriginResourcePolicy: { policy: 'cross-origin' }
  })
);
app.use(compression());
app.use(express.json());
app.use('/uploads', express.static('uploads'));

// Placeholder, will be set in index.js
let ioInstance = null;

// Middleware to inject `req.io`
app.use((req, res, next) => {
  if (ioInstance) {
    req.io = ioInstance;
  }
  next();
});

// Routes
app.use('/api/users', userRoutes);
app.use('/api/paintings', paintingsRoutes);
app.use('/api/exhibitions', exhibitionRoutes);
app.use('/api/museums', museumRoutes);
app.use('/api/reviews', reviewRoutes);
app.use('/api/artists', artistRoutes);
app.use('/api/favorites', favoritesRoutes);
app.use('/api/statistics', statisticsRoutes);
app.use('/api/painting_status', paintingStatusRoutes);
app.use('/api/curators', curatorRoutes);
app.use('/api/notifications', notificationRoutes);

app.get('/', (req, res) => {
  res.send('API is working');
});

// Function to set `io` from index.js
export const setSocketIO = (io) => {
  ioInstance = io;
};

// Function to set `io` from index.js
app.use('/api/', authRoutes);
export default app;
