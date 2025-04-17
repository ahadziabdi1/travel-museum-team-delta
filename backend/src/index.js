import http from 'http';
import { Server } from 'socket.io';
import config from './config/config.js';
import sequelize from './config/sequelize.js';
import app from './express.js';

const server = http.createServer(app);

const io = new Server(server, {
  cors: {
    origin: "http://localhost:3000",
    methods: ["GET", "POST", "PUT", "DELETE"],
  },
});

// Optional: Attach io to app so you can use it in routes/controllers
app.set("io", io);

io.on("connection", (socket) => {
  console.log("New client connected");

  socket.on("disconnect", () => {
    console.log("Client disconnected");
  });
});

const startServer = async () => {
  try {
    await sequelize.authenticate();
    console.log('Database connected successfully.');

    server.listen(config.port, (err) => {
      if (err) {
        console.error(err);
      } else {
        console.log(`Server is running on port ${config.port}`);
      }
    });
  } catch (err) {
    console.error("Unable to connect to the database:", err.message);
  }
};

startServer();
