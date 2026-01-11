import express from "express";
import { config } from "dotenv";
import serverRoutes from "./routes/server.route";
import { connectDB } from "./lib/db.config";
import cookieParser from "cookie-parser";
import cors from "cors";
import { app, server } from "./lib/socket";

config();

app.use(express.json());
app.use(cookieParser()); // should be before api routes
app.use(
  cors({
    origin: process.env.CLIENT_URL as string,
    credentials: true,
  })
);
app.use("/api", serverRoutes);

server.listen(process.env.PORT || 8081, () => {
  console.log(`Server is running on port ${process.env.PORT || 8081}`);
  connectDB();
});
