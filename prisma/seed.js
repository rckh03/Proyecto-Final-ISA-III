import { PrismaClient } from '../generated/prisma/index.js';

const prisma = new PrismaClient();

async function main() {
  console.log('Seeding database...');

  // Create Categories
  const laptops = await prisma.category.upsert({
    where: { name: 'Laptops' },
    update: {},
    create: { name: 'Laptops' },
  });

  const smartphones = await prisma.category.upsert({
    where: { name: 'Smartphones' },
    update: {},
    create: { name: 'Smartphones' },
  });

  const accessories = await prisma.category.upsert({
    where: { name: 'Accesorios' },
    update: {},
    create: { name: 'Accesorios' },
  });

  // Create Products
  await prisma.product.createMany({
    data: [
      {
        name: 'Laptop Pro X',
        description: 'Potencia y portabilidad para profesionales.',
        price: 1299.00,
        stock: 10,
        categoryId: laptops.id,
        image: 'https://placehold.co/600x400/004B8D/ffffff?text=Laptop+Pro+X'
      },
      {
        name: 'Smartphone Z',
        description: 'La mejor cámara del mercado en tu bolsillo.',
        price: 899.00,
        stock: 20,
        categoryId: smartphones.id,
        image: 'https://placehold.co/600x400/00AEEF/ffffff?text=Smartphone+Z'
      },
      {
        name: 'Auriculares NoiseCancel',
        description: 'Sonido inmersivo sin distracciones.',
        price: 299.00,
        stock: 50,
        categoryId: accessories.id,
        image: 'https://placehold.co/600x400/333333/ffffff?text=Headphones'
      },
    ],
  });

  console.log('Database seeded!');
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
