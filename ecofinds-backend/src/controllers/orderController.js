import prisma from "../config/db.js";

export const createOrder = async (req, res) => {
  const { userId, listingId } = req.body;
  const order = await prisma.order.create({ data: { userId, listingId } });
  res.json(order);
};

export const getOrders = async (req, res) => {
  const orders = await prisma.order.findMany({
    where: { userId: req.params.userId },
    include: { listing: true },
  });
  res.json(orders);
};
