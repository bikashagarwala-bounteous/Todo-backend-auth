import express from "express";
import mongoose from "mongoose";
import cookieParser from "cookie-parser";
// import cors from "cors";
import dotenv from "dotenv";

import authRoutes from "./routes/auth.routes";
import todoRoutes from "./routes/todo.routes";

dotenv.config();

const app = express();

// app.use(
//   cors({
//     origin: process.env.FRONTEND_URL,
//     credentials: true,
//   })
// );

app.use(express.json());
app.use(cookieParser());

let isConnected = false;

async function connectDB() {
  if (isConnected) return;

  const db = await mongoose.connect(process.env.DATABASE_URL as string);
  isConnected = db.connections[0].readyState === 1;
}

app.use("/api/auth", authRoutes);
app.use("/api/todos", todoRoutes);

app.use((err: any, req: any, res: any, next: any) => {
  console.error(err);
  res.status(500).json({ message: "Internal Server Error" });
});

export default async function handler(req: any, res: any) {
  await connectDB();
  return app(req, res);
}
