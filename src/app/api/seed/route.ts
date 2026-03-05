import { NextResponse } from 'next/server';
import { db } from '@/lib/db';
import { sampleMaterials, materialToDb } from '@/lib/products';

let isSeeded = false;

export async function GET() {
  try {
    if (isSeeded) {
      return NextResponse.json({ message: 'Already seeded' });
    }

    const existingCount = await db.material.count();
    
    if (existingCount > 0) {
      isSeeded = true;
      return NextResponse.json({ message: `Database already has ${existingCount} materials` });
    }
    
    // Seed materials
    for (const material of sampleMaterials) {
      await db.material.create({
        data: materialToDb(material),
      });
    }
    
    isSeeded = true;
    return NextResponse.json({ message: `Seeded ${sampleMaterials.length} materials` });
  } catch (error) {
    console.error('Seed error:', error);
    return NextResponse.json({ error: 'Seed failed' }, { status: 500 });
  }
}
