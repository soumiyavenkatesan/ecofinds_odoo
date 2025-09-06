import prisma from "../config/db.js";
import { hashPassword, comparePassword } from "../utils/hash.js";

export const register = async (req, res) => {
  try {
    const { email, password, username } = req.body;
    const hashed = await hashPassword(password);

    const user = await prisma.user.create({
      data: { email, passwordHash: hashed, username },
    });

    res.json({ id: user.id, email: user.email, username: user.username });
  } catch (e) {
    res.status(400).json({ error: "User already exists" });
  }
};

export const login = async (req, res) => {
  const { email, password } = req.body;
  const user = await prisma.user.findUnique({ where: { email } });

  if (!user) return res.status(401).json({ error: "Invalid credentials" });

  const isValid = await comparePassword(password, user.passwordHash);
  if (!isValid) return res.status(401).json({ error: "Invalid credentials" });

  res.json({ id: user.id, email: user.email, username: user.username });
};
