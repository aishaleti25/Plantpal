const express = require('express');
const cors = require('cors');
const { PrismaClient } = require('@prisma/client');
require('dotenv').config(); // ✅ <-- add this line
const prisma = new PrismaClient();
const app = express();
app.use(cors());
app.use(express.json());

// 🌿 Get all plants
app.get('/api/plants', async (req, res) => {
  const plants = await prisma.plant.findMany({ include: { careLogs: true } });
  res.json(plants);
});

// 🌱 Add new plant
app.post('/api/plants', async (req, res) => {
  const { name, species, wateringFreq, lastWatered, notes } = req.body;
  const plant = await prisma.plant.create({
    data: { name, species, wateringFreq: Number(wateringFreq), lastWatered: new Date(lastWatered), notes }
  });
  res.json(plant);
});

// 🪴 Update a plant
app.put('/api/plants/:id', async (req, res) => {
  const { id } = req.params;
  const { name, species, wateringFreq, lastWatered, notes } = req.body;
  const plant = await prisma.plant.update({
    where: { id: Number(id) },
    data: { name, species, wateringFreq: Number(wateringFreq), lastWatered: new Date(lastWatered), notes }
  });
  res.json(plant);
});

// ❌ Delete a plant
app.delete('/api/plants/:id', async (req, res) => {
  const { id } = req.params;
  await prisma.careLog.deleteMany({ where: { plantId: Number(id) } });
  await prisma.plant.delete({ where: { id: Number(id) } });
  res.json({ message: 'Plant removed' });
});

// 🌼 Log a care action
app.post('/api/plants/:id/care', async (req, res) => {
  const { id } = req.params;
  const { action } = req.body;
  const log = await prisma.careLog.create({
    data: { plantId: Number(id), action, date: new Date() }
  });
  res.json(log);
});

app.listen(4000, () => console.log('🌿 PlantPal API running on http://localhost:4000'));

