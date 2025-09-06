import express from "express";
import cors from "cors";
import { PrismaClient } from "@prisma/client";

const app = express();
const prisma = new PrismaClient();

app.use(cors()); // allow frontend to access backend
app.use(express.json());

// ---------------- AUTH ----------------
app.post("/api/register", async (req, res) => {
  const { email, password, username } = req.body;
  try {
    const user = await prisma.user.create({
      data: { email, passwordHash: password, username },
    });
    res.json(user);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
});

app.post("/api/login", async (req, res) => {
  const { email, password } = req.body;
  const user = await prisma.user.findUnique({ where: { email } });
  if (!user || user.passwordHash !== password) {
    return res.status(401).json({ error: "Invalid credentials" });
  }
  res.json({ message: "Login successful", user });
});

// ---------------- LISTINGS ----------------
app.post("/api/listings", async (req, res) => {
  const { ownerId, title, description, category, type, price } = req.body;
  try {
    const listing = await prisma.listing.create({
      data: { ownerId, title, description, category, type, price },
    });
    res.json(listing);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
});

app.get("/api/listings", async (req, res) => {
  const { category, search } = req.query;
  let where = {};
  if (category) where.category = category;
  if (search) where.title = { contains: search, mode: "insensitive" };

  const listings = await prisma.listing.findMany({ where });
  res.json(listings);
});

// ---------------- ORDERS ----------------
app.post("/api/orders", async (req, res) => {
  const { userId, listingId } = req.body;
  try {
    const order = await prisma.order.create({
      data: { userId, listingId },
    });
    res.json(order);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
});

// ---------------- MESSAGES ----------------
app.post("/api/messages", async (req, res) => {
  const { senderId, receiverId, content } = req.body;
  try {
    const message = await prisma.message.create({
      data: { senderId, receiverId, content },
    });
    res.json(message);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
});

app.get("/api/messages/:userId", async (req, res) => {
  const { userId } = req.params;
  const messages = await prisma.message.findMany({
    where: { OR: [{ senderId: userId }, { receiverId: userId }] },
  });
  res.json(messages);
});

export default app;
