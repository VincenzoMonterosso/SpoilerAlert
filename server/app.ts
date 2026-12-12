import express from "express";
import { clerkMiddleware, getAuth, clerkClient } from "@clerk/express";
import { prisma } from "./lib/prisma";

export const app = express();
app.use(express.json());
app.use(clerkMiddleware());

app.get("/products/:barcode", async (req, res) => {
  const { barcode } = req.params;
  // The weird looking regex below just makes sure that the barcode is only made up only of digits
  if (!/^\d+$/.test(barcode)) {
    return res.status(400).json({ error: "invalid barcode" });
  }
  const response = await fetch(
    `https://world.openfoodfacts.org/api/v2/product/${barcode}?fields=product_name`,
    { headers: { "User-Agent": "SpoilerAlert/1.0" } },
  );
  const data = await response.json();
  if (!data.product?.product_name) {
    return res.status(404).json({ error: "product not found" });
  }
  res.json({ name: data.product.product_name });
});

app.use("/items", (req, res, next) => {
  const { userId } = getAuth(req);
  if (!userId) {
    return res.status(401).json({ error: "sign in required" });
  }
  res.locals.userId = userId;
  next();
});

app.get("/items", async (req, res) => {
  const items = await prisma.item.findMany({
    where: { userId: res.locals.userId },
    orderBy: { expiration: "asc" },
  });
  res.json(items);
});

app.post("/items", async (req, res) => {
  const { userId } = res.locals;
  const { name, barcode, quantity, expiration } = req.body;
  if (!name || !expiration) {
    return res.status(400).json({ error: "name and expiration are required" });
  }
  const exists = await prisma.user.findUnique({ where: { id: userId } });
  if (!exists) {
    const user = await clerkClient.users.getUser(userId);
    await prisma.user.create({
      data: { id: userId, email: user.primaryEmailAddress!.emailAddress },
    });
  }
  const item = await prisma.item.create({
    data: { userId, name, barcode, quantity, expiration: new Date(expiration) },
  });
  res.status(201).json(item);
});

app.patch("/items/:id", async (req, res) => {
  const { name, quantity, expiration } = req.body;
  const { count } = await prisma.item.updateMany({
    where: { id: Number(req.params.id), userId: res.locals.userId },
    data: { name, quantity, ...(expiration && { expiration: new Date(expiration), notified: null }) },
  });
  if (count === 0) {
    return res.status(404).json({ error: "item not found" });
  }
  res.status(204).end();
});

app.delete("/items/:id", async (req, res) => {
  const { count } = await prisma.item.deleteMany({
    where: { id: Number(req.params.id), userId: res.locals.userId },
  });
  if (count === 0) {
    return res.status(404).json({ error: "item not found" });
  }
  res.status(204).end();
});
