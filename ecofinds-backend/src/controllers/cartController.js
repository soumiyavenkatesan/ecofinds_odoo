import prisma from "../config/db.js";

export const addToCart = async (req, res) => {
  const { userId, listingId } = req.body;
  const item = await prisma.cartItem.create({ data: { userId, listingId } });
  res.json(item);
};

export const getCart = async (req, res) => {
  const cart = await prisma.cartItem.findMany({
    where: { userId: req.params.userId },
    include: { listing: true },
  });
  res.json(cart);
};
