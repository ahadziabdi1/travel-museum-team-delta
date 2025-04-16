import express from 'express';
import userRoutes from './routes/userRoutes.js';
import config from './config/config.js';
import sequelize from './config/sequelize.js';
import app from './express.js';

const startServer = async () => {
  try {
    await sequelize.authenticate();
    console.log('Database connection has been established successfully.');

    app.listen(config.port, err => {
      if (err) {
        console.error(err);
      } else {
        console.log(`Server is running on port ${config.port}`);
      }
    });
  } catch (err) {
    throw Error("Unable to connect to the database:", err.message);
  }
};

startServer();
