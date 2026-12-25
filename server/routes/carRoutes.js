
import express from "express";
import Car from "../models/Car.js";

const router = express.Router();

// Barcha avtomobillar
router.get("/", async (req, res) => {
  try {
    const cars = await Car.find().sort({ createdAt: -1 });
    res.json(cars);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// Yangi avtomobil qo'shish
router.post("/", async (req, res) => {
  try {
    const car = await Car.create(req.body);
    res.status(201).json(car);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
});

// Avtomobilni o'chirish
router.delete("/:id", async (req, res) => {
  try {
    const car = await Car.findByIdAndDelete(req.params.id);

    if (!car) {
      return res.status(404).json({
        message: "Avtomobil topilmadi"
      });
    }

    res.json({ message: "Avtomobil o'chirildi" });
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
});

export default router;
