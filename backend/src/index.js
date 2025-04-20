// index.js
import { createServer } from 'http';
import { Server } from 'socket.io';
import config from './config/config.js';
import sequelize from './config/sequelize.js';
import app, { setSocketIO } from './express.js';

const httpServer = createServer(app);

const io = new Server(httpServer, {
  cors: {
    origin: 'http://localhost:3000',
    methods: ['GET', 'POST', 'PUT', 'DELETE'],
  },
});

setSocketIO(io);

io.on('connection', (socket) => {
  console.log('Socket connected:', socket.id);

  socket.on('disconnect', () => {
    console.log('Socket disconnected:', socket.id);
  });
});

const startServer = async () => {
  try {
    await sequelize.authenticate();
    console.log('Database connection established.');

    httpServer.listen(config.port, () => {
      console.log(`Server running at http://localhost:${config.port}`);
    });
  } catch (err) {
    console.error('Database connection error:', err.message);
  }
};

startServer();
