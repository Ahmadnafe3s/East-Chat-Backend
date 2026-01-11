import { Server } from "socket.io";
import "dotenv/config";
import express from "express";
import http from "http";

const app = express();
const server = http.createServer(app);

// 🛠️ Correct type declaration
const onlineUsersMap: Record<string, string> = {};

// 🧠 Utility function
const isRecieverOnline = (recieverId: string) => {
  return onlineUsersMap[recieverId]; // returns socket ID if online
};

const io = new Server(server, {
  cors: {
    origin: process.env.CLIENT_URL,
  },
});

io.on("connection", (socket) => {
  console.log("a user connected");
  const userId = socket.handshake.query.userId as string;

  if (userId) {
    onlineUsersMap[userId] = socket.id;

    // 🔄 Broadcast current online users
    io.emit("getOnlineUsers", Object.keys(onlineUsersMap));
  }

  socket.on("disconnect", () => {
    console.log("a user disconnected");
    delete onlineUsersMap[userId]; // ✅ Safe delete

    io.emit("getOnlineUsers", Object.keys(onlineUsersMap));
  });
});

export { io, server, app, isRecieverOnline };
