import mongoose from "mongoose";
import { DB_NAME } from "../constants.js";

const mongoURI = process.env.MONGO_URI;

console.log("Mongo URI =", mongoURI);   // <-- ADD THIS

const connectToMongo = async () => {
  try {
    const connectionInstance = await mongoose.connect(
      `${mongoURI}/${DB_NAME}`
    );

    console.log(`Connected to Mongo !! HOST: ${connectionInstance.connection.host}`);
  } catch (error) {
    console.error("Error connecting with database", error);
    process.exit(1);
  }
};

export default connectToMongo;