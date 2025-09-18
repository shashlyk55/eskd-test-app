import mongoose from "mongoose";

export const connectDb = async () => {
  try {
    const dbUri = process.env.DB_URI || "mongodb://localhost:27017/messageapp";
    await mongoose.connect(dbUri);
    console.log("db connected");
  } catch (err) {
    console.log("db connecting error");
    process.exit(1);
  }
};
