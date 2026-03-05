import { NextRequest, NextResponse } from 'next/server';
import {
  getMaterials,
  getMaterialById,
  upsertMaterial,
  deleteMaterial,
  seedMaterials,
} from '@/lib/products';

// GET /api/materials - Get all materials with optional filters
export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url);

    // Check if we need to seed
    const shouldSeed = searchParams.get('seed') === 'true';
    if (shouldSeed) {
      await seedMaterials();
    }

    const filters = {
      type: searchParams.get('type')?.split(',').filter(Boolean) as undefined | string[],
      brand: searchParams.get('brand')?.split(',').filter(Boolean) as undefined | string[],
      colorTone: searchParams.get('colorTone')?.split(',').filter(Boolean) as undefined | string[],
      texture: searchParams.get('texture')?.split(',').filter(Boolean) as undefined | string[],
      priceMin: searchParams.get('priceMin') ? parseFloat(searchParams.get('priceMin')!) : undefined,
      priceMax: searchParams.get('priceMax') ? parseFloat(searchParams.get('priceMax')!) : undefined,
      inStock: searchParams.get('inStock') === 'true' ? true : searchParams.get('inStock') === 'false' ? false : undefined,
      search: searchParams.get('search') || undefined,
    };

    const materials = await getMaterials(filters);

    // If requesting a single material by ID
    const id = searchParams.get('id');
    if (id) {
      const material = await getMaterialById(id);
      if (!material) {
        return NextResponse.json({ error: 'Material not found' }, { status: 404 });
      }
      return NextResponse.json({ material });
    }

    return NextResponse.json({ materials });
  } catch (error) {
    console.error('Error fetching materials:', error);
    return NextResponse.json(
      { error: 'Failed to fetch materials' },
      { status: 500 }
    );
  }
}

// POST /api/materials - Create a new material
export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const material = await upsertMaterial(null, body);
    return NextResponse.json({ material }, { status: 201 });
  } catch (error) {
    console.error('Error creating material:', error);
    return NextResponse.json(
      { error: 'Failed to create material' },
      { status: 500 }
    );
  }
}

// PUT /api/materials - Update an existing material
export async function PUT(request: NextRequest) {
  try {
    const body = await request.json();
    const { id, ...materialData } = body;

    if (!id) {
      return NextResponse.json(
        { error: 'Material ID is required' },
        { status: 400 }
      );
    }

    const material = await upsertMaterial(id, materialData);
    return NextResponse.json({ material });
  } catch (error) {
    console.error('Error updating material:', error);
    return NextResponse.json(
      { error: 'Failed to update material' },
      { status: 500 }
    );
  }
}

// DELETE /api/materials - Delete a material
export async function DELETE(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url);
    const id = searchParams.get('id');

    if (!id) {
      return NextResponse.json(
        { error: 'Material ID is required' },
        { status: 400 }
      );
    }

    await deleteMaterial(id);
    return NextResponse.json({ success: true });
  } catch (error) {
    console.error('Error deleting material:', error);
    return NextResponse.json(
      { error: 'Failed to delete material' },
      { status: 500 }
    );
  }
}
