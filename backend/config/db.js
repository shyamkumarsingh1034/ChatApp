import mongoose from "mongoose";
import dotenv from "dotenv";

dotenv.config();

const connectDb = async () => {
  try {
    await mongoose.connect(process.env.MONGODB_URL);
    console.log("Db Connectd");
  } catch (error) {
    console.log("Db Error", error.message);
  }
};

export default connectDb;
