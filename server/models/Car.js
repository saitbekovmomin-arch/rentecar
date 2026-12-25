
import mongoose from "mongoose";

const carSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: true,
      trim: true
    },
    category: {
      type: String,
      required: true
    },
    year: {
      type: Number,
      required: true
    },
    price: {
      type: Number,
      required: true,
      min: 0
    },
    transmission: String,
    fuel: String,
    seats: Number,
    rating: {
      type: Number,
      default: 5
    },
    image: {
      type: String,
      default: ""
    },
    available: {
      type: Boolean,
      default: true
    }
  },
  { timestamps: true }
);

const Car = mongoose.model("Car", carSchema);

export default Car;
