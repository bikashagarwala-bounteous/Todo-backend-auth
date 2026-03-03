import mongoose from "mongoose";

let isConnected = false;

export const connectDB = async () => {
  if (isConnected) return;

  const db = await mongoose.connect(process.env.DATABASE_URL as string);
  isConnected = !!db.connections[0].readyState;
};