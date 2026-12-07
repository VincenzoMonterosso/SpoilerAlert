import express from "express";
import { prisma } from "./lib/prisma";

const app = express();
app.use(express.json());

// This will be removed once clerk is hooked up
const userId = "test-user";
await prisma.user.upsert({
  where: { id: userId },
  update: {},
  create: { id: userId, email: "test@example.com" },
});

app.get("/items", async (req, res) => {
  const items = await prisma.item.findMany({
    where: { userId },
    orderBy: { expiration: "asc" },
  });
  res.json(items);
});

app.post("/items", async (req, res) => {
  const { name, barcode, quantity, expiration } = req.body;
  if (!name || !expiration) {
    return res.status(400).json({ error: "name and expiration are required" });
  }
  const item = await prisma.item.create({
    data: { userId, name, barcode, quantity, expiration: new Date(expiration) },
  });
  res.status(201).json(item);
});

app.delete("/items/:id", async (req, res) => {
  const { count } = await prisma.item.deleteMany({
    where: { id: Number(req.params.id), userId },
  });
  if (count === 0) {
    return res.status(404).json({ error: "item not found" });
  }
  res.status(204).end();
});

app.listen(3000, () => console.log("Listening on http://localhost:3000"));
