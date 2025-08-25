const express=require('express')
const router=express.Router()
const Food=require('../models/Food')

router.post("/", async (req, res) => {
  try {
    const food = new Food(req.body);
    await food.save();
    res.status(201).json(food);
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
});

router.get("/", async (req, res) => {
  try {
    const foods = await Food.find().populate("restaurant");
    res.json(foods);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

module.exports=router