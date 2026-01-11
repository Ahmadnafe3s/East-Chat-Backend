import mongoose from "mongoose";
import dotenv from "dotenv";
dotenv.config();

export const connectDB = async () => {
  try {
    if (mongoose.connection.readyState === 1) {
      return console.log("MongoDB is already connected");
    }
    await mongoose.connect(process.env.MONGO_URI as string);
    console.log(`✅ Database connected successfully`);
  } catch (error) {
    console.error(`Error connecting to MongoDB: ${error}`);
    process.exit(1); // Exit the process with failure
  }
};
