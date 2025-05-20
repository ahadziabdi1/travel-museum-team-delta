import { createServer } from 'http';
import { Server } from 'socket.io';
import config from './config/config.js';
import sequelize from './config/sequelize.js';
import app, { setSocketIO } from './express.js';
import logger from './services/loggerService.js';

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
