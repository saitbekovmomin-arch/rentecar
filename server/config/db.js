
import mongoose from "mongoose";

const connectDB = async () => {
  try {
    if (!process.env.MONGO_URI) {
      console.log("MongoDB URI topilmadi");
      return false;
    }

    await mongoose.connect(process.env.MONGO_URI);

    console.log("MongoDB muvaffaqiyatli ulandi!");
    return true;
  } catch (error) {
    console.error("MongoDB xatosi:", error.message);
    return false;
  }
};

export default connectDB;
