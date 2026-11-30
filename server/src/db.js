import mongoose from "mongoose";

/**
 * @returns {Promise<typeof mongoose>}
 */
export async function connectDb() {
  if (mongoose.connection.readyState >= 1) {
    return mongoose;
  }
  const uri = process.env.MONGODB_URI;
  if (!uri?.trim()) {
    throw new Error("MONGODB_URI is not set (see server/env.example)");
  }
  await mongoose.connect(uri);
  return mongoose;
}
