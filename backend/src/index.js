import { createServer } from 'http';
import { Server } from 'socket.io';
import config from './config/config.js';
import sequelize from './config/sequelize.js';
import app, { setSocketIO } from './express.js';
import logger from './services/loggerService.js';
import jwt from 'jsonwebtoken';



const httpServer = createServer(app);

const io = new Server(httpServer, {
  cors: {
    origin: 'http://localhost:3000',
    methods: ['GET', 'POST', 'PUT', 'DELETE'],
  },
});

setSocketIO(io);

io.on('connection', (socket) => {
  logger.info(`Socket connected: ${socket.id}`);

  const token = socket.handshake.auth?.token;

  if (!token) {
    logger.info('Socket connection without token — not joining any rooms');
    return;
  }

  try {
    const decoded = jwt.verify(token, config.jwtSecret);

    if (decoded.role === 'admin') {
      socket.join('admin-room');
      logger.info(`Admin socket joined room: ${socket.id}`);
    } else {
      logger.info(`User ${decoded.role} connected but not joined to admin-room`);
    }

    socket.user = decoded;
  } catch (err) {
    logger.warn('Invalid socket token:', err.message);
  }

  socket.on('disconnect', () => {
    logger.info(`Socket disconnected: ${socket.id}`);
  });
});


const startServer = async () => {
  try {
    await sequelize.authenticate();
    logger.info('Database connection established.');

    httpServer.listen(config.port, () => {
      logger.info(`Server running at http://localhost:${config.port}`);
    });
  } catch (err) {
    logger.error('Database connection error:', err.message);
  }
};

startServer();
