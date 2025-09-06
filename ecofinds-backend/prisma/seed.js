// prisma/seed.js
import { PrismaClient } from "@prisma/client";
const prisma = new PrismaClient();

async function main() {
  // Create 2 users
  const user1 = await prisma.user.create({
    data: {
      email: "alice@example.com",
      passwordHash: "hashed_password_1",
      username: "Alice",
    },
  });

  const user2 = await prisma.user.create({
    data: {
      email: "bob@example.com",
      passwordHash: "hashed_password_2",
      username: "Bob",
    },
  });

  // Create listing for Alice
  const listing1 = await prisma.listing.create({
    data: {
      title: "Eco-friendly Backpack",
      description: "Made from recycled materials.",
      category: "Accessories",
      type: "SELL",
      price: 1200,
      ownerId: user1.id,
    },
  });

  // Create order by Bob
  await prisma.order.create({
    data: {
      userId: user2.id,
      listingId: listing1.id,
      status: "PENDING",
    },
  });

  // Create a message between Alice and Bob
  await prisma.message.create({
    data: {
      senderId: user2.id,
      receiverId: user1.id,
      content: "Hi Alice, can you give me a discount?",
    },
  });

  console.log("🌱 Database seeded successfully!");
}

main()
  .then(() => prisma.$disconnect())
  .catch((e) => {
    console.error(e);
    prisma.$disconnect();
    process.exit(1);
  });
