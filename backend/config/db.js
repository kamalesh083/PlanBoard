import mongoose from "mongoose";

const connectDB = async () => {
  try {
    await mongoose.connect(process.env.DBCONNNECT);
    console.log("MongoDB connected");
  } catch (err) {
    console.error("Connection Failed", err.message);
    process.exit(1);
  }
};

export default connectDB;
