import mongoose from "mongoose";

const connectDB = async () => {
  console.log("========== MONGO URI ==========");
  console.log(process.env.MONGO_URI);
  console.log("===============================");

  try {
    await mongoose.connect(process.env.MONGO_URI);

    console.log("MongoDB Connected");
  } catch (error) {
    console.error(error);
    process.exit(1);
  }
};

export default connectDB;