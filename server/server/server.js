
import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import connectDB from "./config/db.js";
import carRoutes from "./routes/carRoutes.js";

dotenv.config();

const app = express();

app.use(cors({
  origin: "http://localhost:5173"
}));

app.use(express.json());

app.get("/", (req, res) => {
  res.json({
    message: "RENTecar PRO API ishlayapti!",
    status: "success"
  });
});

app.get("/api/health", (req, res) => {
  res.json({
    server: "online",
    database: "checking"
  });
});

app.use("/api/cars", carRoutes);

const PORT = process.env.PORT || 5000;

const startServer = async () => {
  await connectDB();

  app.listen(PORT, () => {
    console.log(`RENTecar PRO server: http://localhost:${PORT}`);
  });
};

startServer();
