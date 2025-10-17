const { PrismaClient } = require('@prisma/client');
const prisma = new PrismaClient();

async function main() {
  // 1️⃣ Create user only if it doesn't already exist
  let user = await prisma.user.findUnique({
    where: { email: 'test@example.com' },
  });

  if (!user) {
    user = await prisma.user.create({
      data: {
        email: 'test@example.com',
        password: 'password123',
      },
    });
  }

  // 2️⃣ Create sample plants for that user
  const plants = [
    {
      name: 'Aloe Vera',
      species: 'Aloe',
      wateringFreq: 7,
      lastWatered: new Date(),
      notes: 'Loves sunlight',
      userId: user.id,
    },
    {
      name: 'Money Plant',
      species: 'Epipremnum aureum',
      wateringFreq: 5,
      lastWatered: new Date(),
      notes: 'Keep soil moist',
      userId: user.id,
    },
    {
      name: 'Snake Plant',
      species: 'Sansevieria',
      wateringFreq: 10,
      lastWatered: new Date(),
      notes: 'Low maintenance',
      userId: user.id,
    },
  ];

  for (const plant of plants) {
    await prisma.plant.create({ data: plant });
  }

  console.log('✅ Seeded users and plants!');
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });

