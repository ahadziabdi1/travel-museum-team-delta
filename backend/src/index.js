import express from 'express';
import { createServer } from 'http';
import { Server } from 'socket.io';
import config from './config/config.js';
import sequelize from './config/sequelize.js';
import app from './express.js';

// Create HTTP server to support both Express and Socket.IO
const httpServer = createServer(app);

const io = new Server(httpServer, {
  cors: {
    origin: 'http://localhost:3000',
    methods: ['GET', 'POST']
  }
});

io.on('connection', (socket) => {
  console.log('Socket connected:', socket.id);

  socket.on('disconnect', () => {
    console.log('Socket disconnected:', socket.id);
  });
});

// Main server startup logic
const startServer = async () => {
  try {
    await sequelize.authenticate();
    console.log('Database connection established.');

    httpServer.listen(config.port, (err) => {
      if (err) {
        console.error('Server failed to start:', err);
      } else {
        console.log(`Server running at http://localhost:${config.port}`);
      }
    });
  } catch (err) {
    console.error('Database connection error:', err.message);
  }
};

startServer();
