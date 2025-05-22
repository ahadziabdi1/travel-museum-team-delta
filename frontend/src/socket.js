import { io } from "socket.io-client";

const socket = io("http://localhost:5050", {
  auth: {
    token: localStorage.getItem("token"), 
  },
  transports: ["websocket"], 
  withCredentials: true,
});

export default socket;
