import { io } from "socket.io-client";

const socket = io("http://localhost:5050", {
  auth: {
    token: localStorage.getItem("token"), // must exist
  },
  transports: ["websocket"], // optional, but helps
  withCredentials: true,
});

export default socket;
