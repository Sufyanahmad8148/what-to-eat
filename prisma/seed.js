const { PrismaClient } = require("@prisma/client");
const prisma = new PrismaClient();
async function main(){
  // Clear
  await prisma.history.deleteMany();
  await prisma.favorite.deleteMany();
  await prisma.menuItem.deleteMany();
  await prisma.restaurant.deleteMany();
  await prisma.dish.deleteMany();

  // Sample dishes (global)
  await prisma.dish.createMany({
    data: [
      {
        name: "Daal Chawal",
        country: "Pakistan",
        cuisine: "Pakistani",
        category: "Desi",
        ingredients: "lentils,rice,oil,spices,onion,tomato",
        servings: 2,
        costEstimate: 250,
        totalTime: 30,
        dietaryTags: "halal,vegetarian",
        popularity: 90
      },
      {
        name: "Aloo Paratha",
        country: "Pakistan",
        cuisine: "Pakistani",
        category: "Desi",
        ingredients: "flour,potato,oil,butter,spices",
        costEstimate: 200,
        servings: 1,
        totalTime: 25,
        dietaryTags: "halal,vegetarian",
        popularity: 80
      },
      {
        name: "Zinger Burger",
        country: "Pakistan",
        cuisine: "Fast Food",
        category: "Fast Food",
        ingredients: "bun,chicken,lettuce,mayonnaise",
        costEstimate: 420,
        servings: 1,
        totalTime: 15,
        dietaryTags: "",
        popularity: 85
      }
    ]
  });

  // Restaurants and menu
  const r1 = await prisma.restaurant.create({
    data: {
      name: "Desi Bites",
      country: "Pakistan",
      city: "Karachi",
      address: "Main St",
      cuisine: "Pakistani",
      rating: 4.5,
      deliveryFee: 50,
      lastUpdated: new Date()
    }
  });
  const r2 = await prisma.restaurant.create({
    data: {
      name: "FastFood Corner",
      country: "Pakistan",
      city: "Karachi",
      address: "Food Ave",
      cuisine: "Fast Food",
      rating: 4.3,
      deliveryFee: 40,
      lastUpdated: new Date()
    }
  });

  await prisma.menuItem.createMany({
    data: [
      { restaurantId: r1.id, name: "Chicken Karahi", category: "Desi", cuisine: "Pakistani", price: 700, servings: 2, popularity: 90 },
      { restaurantId: r1.id, name: "Daal Chawal", category: "Desi", cuisine: "Pakistani", price: 250, servings: 2, popularity: 95 },
      { restaurantId: r2.id, name: "Zinger Burger + Fries", category: "Fast Food", cuisine: "Fast Food", price: 480, servings: 1, popularity: 88 }
    ]
  });

  console.log("Seed completed");
}
main().catch(e=>{console.error(e);process.exit(1)}).finally(()=>process.exit());
