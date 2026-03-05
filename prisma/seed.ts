import { PrismaClient } from '@prisma/client';
import { sampleMaterials, materialToDb } from './products';

const prisma = new PrismaClient();

async function main() {
  console.log('Starting seed...');
  
  // Check if materials already exist
  const existingCount = await prisma.material.count();
  
  if (existingCount > 0) {
    console.log(`Database already has ${existingCount} materials. Skipping seed.`);
    return;
  }
  
  // Seed materials
  for (const material of sampleMaterials) {
    await prisma.material.create({
      data: materialToDb(material),
    });
  }
  
  console.log(`Seeded ${sampleMaterials.length} materials`);
}

main()
  .catch((e) => {
    console.error('Seed error:', e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
