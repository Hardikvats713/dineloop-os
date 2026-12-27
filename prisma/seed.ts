import { PrismaClient } from "@prisma/client";
import { hashPassword } from "../src/lib/auth";

const prisma = new PrismaClient();

async function main() {
  const restaurant = await prisma.restaurant.upsert({
    where: { slug: "brew-house-cafe" },
    update: {},
    create: {
      name: "Brew House Cafe",
      slug: "brew-house-cafe",
      timezone: "Asia/Kolkata",
      tables: {
        create: [
          { label: "Table 1" },
          { label: "Table 2" },
          { label: "Table 3" },
        ],
      },
      menuItems: {
        create: [
          {
            category: "Cold Brew & Coffee",
            name: "Classic Vietnamese Iced Coffee",
            description: "Strong dark roast brewed over condensed milk and ice.",
            pricePaise: 24000,
            isVeg: true,
          },
          {
            category: "Cold Brew & Coffee",
            name: "Hazelnut Cold Brew",
            description: "18-hour steeped cold brew with toasted hazelnut.",
            pricePaise: 26000,
            isVeg: true,
          },
          {
            category: "Bites & Bakery",
            name: "Truffle Mushroom Croissant",
            description: "Flaky butter croissant with roasted garlic mushrooms.",
            pricePaise: 32000,
            isVeg: true,
          },
        ],
      },
    },
  });

  const owner = await prisma.user.upsert({
    where: { email: "owner@brewhouse.in" },
    update: {},
    create: {
      email: "owner@brewhouse.in",
      name: "Aryan (Cafe Owner)",
      passwordHash: hashPassword("brewhouse123"),
    },
  });

  await prisma.restaurantMember.upsert({
    where: {
      restaurantId_userId: {
        restaurantId: restaurant.id,
        userId: owner.id,
      },
    },
    update: {},
    create: {
      restaurantId: restaurant.id,
      userId: owner.id,
      role: "OWNER",
    },
  });

  console.log("Seeded restaurant & owner:", restaurant.slug, owner.email);
}

main()
  .catch((err) => {
    console.error(err);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
