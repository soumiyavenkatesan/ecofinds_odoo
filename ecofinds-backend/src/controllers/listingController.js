import prisma from "../config/db.js";

export const createListing = async (req, res) => {
  const { ownerId, title, description, category, price, imageUrl } = req.body;
  const listing = await prisma.listing.create({
    data: { ownerId, title, description, category, price, imageUrl },
  });
  res.json(listing);
};

export const getListings = async (req, res) => {
  const { search, category } = req.query;
  let where = {};
  if (search) where.title = { contains: search, mode: "insensitive" };
  if (category) where.category = category;

  const listings = await prisma.listing.findMany({ where });
  res.json(listings);
};

export const getListing = async (req, res) => {
  const listing = await prisma.listing.findUnique({
    where: { id: req.params.id },
  });
  res.json(listing);
};

export const updateListing = async (req, res) => {
  const listing = await prisma.listing.update({
    where: { id: req.params.id },
    data: req.body,
  });
  res.json(listing);
};

export const deleteListing = async (req, res) => {
  await prisma.listing.delete({ where: { id: req.params.id } });
  res.json({ success: true });
};
