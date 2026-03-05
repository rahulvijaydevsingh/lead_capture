import { db } from './db';
import type { Material, MaterialFilters, MaterialRecommendation } from '@/types';

// Sample product data to seed
export const sampleMaterials: Omit<Material, 'id'>[] = [
  // Quartz - Statuario/Calcutta patterns
  {
    name: 'Statuario Bianco',
    type: 'quartz',
    brand: 'AGL',
    colorTone: 'light',
    primaryColors: ['white', 'gray'],
    texture: 'veined',
    pattern: 'Statuario',
    thickness: [15, 18, 20],
    priceRange: { min: 650, max: 850, currency: 'INR', unit: 'per_sqft' },
    porosity: 'low',
    hardness: 7,
    heatResistance: 150,
    stainResistant: true,
    scratchResistant: true,
    suitableFor: ['kitchen', 'bathroom', 'backsplash'],
    indoorOnly: true,
    recommendedForLightBacksplash: true,
    inStock: true,
    stockQuantity: 15,
    leadTime: 3,
    slabSize: { length: 10, width: 5 },
    origin: undefined,
    description: 'Premium white quartz with dramatic grey veining inspired by Italian Statuario marble. Perfect for luxury kitchens and statement backsplashes.',
    recommendedCombos: [],
    imageUrl: '/materials/statuario-bianco.jpg',
  },
  {
    name: 'Calcutta Gold',
    type: 'quartz',
    brand: 'Paradigm',
    colorTone: 'light',
    primaryColors: ['white', 'gold', 'cream'],
    texture: 'veined',
    pattern: 'Calcutta',
    thickness: [15, 18, 20],
    priceRange: { min: 700, max: 900, currency: 'INR', unit: 'per_sqft' },
    porosity: 'low',
    hardness: 7,
    heatResistance: 150,
    stainResistant: true,
    scratchResistant: true,
    suitableFor: ['kitchen', 'bathroom', 'backsplash'],
    indoorOnly: true,
    recommendedForLightBacksplash: true,
    inStock: true,
    stockQuantity: 12,
    leadTime: 5,
    slabSize: { length: 10, width: 5 },
    origin: undefined,
    description: 'Elegant white quartz with warm gold and cream veining. Replicates the timeless beauty of Calcutta marble with superior durability.',
    recommendedCombos: [],
    imageUrl: '/materials/calcutta-gold.jpg',
  },
  {
    name: 'Carrara Classic',
    type: 'quartz',
    brand: 'Qroz',
    colorTone: 'light',
    primaryColors: ['white', 'gray'],
    texture: 'veined',
    pattern: 'Carrara',
    thickness: [15, 18, 20],
    priceRange: { min: 500, max: 700, currency: 'INR', unit: 'per_sqft' },
    porosity: 'low',
    hardness: 7,
    heatResistance: 150,
    stainResistant: true,
    scratchResistant: true,
    suitableFor: ['kitchen', 'bathroom', 'backsplash'],
    indoorOnly: true,
    recommendedForLightBacksplash: true,
    inStock: true,
    stockQuantity: 20,
    leadTime: 2,
    slabSize: { length: 10, width: 5 },
    origin: undefined,
    description: 'Beautiful white quartz with subtle grey veining inspired by Carrara marble. An affordable yet elegant choice for modern kitchens.',
    recommendedCombos: [],
    imageUrl: '/materials/carrara-classic.jpg',
  },
  // Quartz - Plain colors
  {
    name: 'Pure White',
    type: 'quartz',
    brand: 'AGL',
    colorTone: 'light',
    primaryColors: ['white'],
    texture: 'plain',
    pattern: 'Plain',
    thickness: [15, 18, 20],
    priceRange: { min: 400, max: 550, currency: 'INR', unit: 'per_sqft' },
    porosity: 'low',
    hardness: 7,
    heatResistance: 150,
    stainResistant: true,
    scratchResistant: true,
    suitableFor: ['kitchen', 'bathroom', 'backsplash'],
    indoorOnly: true,
    recommendedForLightBacksplash: true,
    inStock: true,
    stockQuantity: 25,
    leadTime: 1,
    slabSize: { length: 10, width: 5 },
    origin: undefined,
    description: 'Clean, minimalist pure white quartz. Perfect for contemporary designs and small spaces where simplicity matters.',
    recommendedCombos: [],
    imageUrl: '/materials/pure-white.jpg',
  },
  {
    name: 'Concrete Grey',
    type: 'quartz',
    brand: 'Paradigm',
    colorTone: 'medium',
    primaryColors: ['gray', 'charcoal'],
    texture: 'plain',
    pattern: 'Plain',
    thickness: [15, 18, 20],
    priceRange: { min: 450, max: 600, currency: 'INR', unit: 'per_sqft' },
    porosity: 'low',
    hardness: 7,
    heatResistance: 150,
    stainResistant: true,
    scratchResistant: true,
    suitableFor: ['kitchen', 'bathroom', 'backsplash'],
    indoorOnly: true,
    recommendedForLightBacksplash: false,
    inStock: true,
    stockQuantity: 18,
    leadTime: 2,
    slabSize: { length: 10, width: 5 },
    origin: undefined,
    description: 'Modern industrial grey quartz with concrete-inspired aesthetics. Ideal for urban contemporary kitchens.',
    recommendedCombos: [],
    imageUrl: '/materials/concrete-grey.jpg',
  },
  {
    name: 'Cream Delight',
    type: 'quartz',
    brand: 'Kalinga',
    colorTone: 'light',
    primaryColors: ['cream', 'beige'],
    texture: 'plain',
    pattern: 'Plain',
    thickness: [15, 18, 20],
    priceRange: { min: 380, max: 520, currency: 'INR', unit: 'per_sqft' },
    porosity: 'low',
    hardness: 7,
    heatResistance: 150,
    stainResistant: true,
    scratchResistant: true,
    suitableFor: ['kitchen', 'bathroom', 'backsplash'],
    indoorOnly: true,
    recommendedForLightBacksplash: true,
    inStock: true,
    stockQuantity: 22,
    leadTime: 3,
    slabSize: { length: 10, width: 5 },
    origin: undefined,
    description: 'Warm cream quartz perfect for traditional and transitional kitchen designs. Creates a welcoming atmosphere.',
    recommendedCombos: [],
    imageUrl: '/materials/cream-delight.jpg',
  },
  // Granite - Dark (Rajasthan)
  {
    name: 'Absolute Black',
    type: 'granite',
    brand: 'GLOBAL',
    colorTone: 'dark',
    primaryColors: ['black'],
    texture: 'plain',
    pattern: 'Plain',
    thickness: [18, 20],
    priceRange: { min: 180, max: 280, currency: 'INR', unit: 'per_sqft' },
    porosity: 'low',
    hardness: 6.5,
    heatResistance: 300,
    stainResistant: true,
    scratchResistant: true,
    suitableFor: ['kitchen', 'bathroom', 'outdoor'],
    indoorOnly: false,
    recommendedForLightBacksplash: false,
    inStock: true,
    stockQuantity: 30,
    leadTime: 5,
    slabSize: { length: 10, width: 6 },
    origin: 'Rajasthan',
    description: 'Premium quality pure black granite from Rajasthan. Timeless elegance with excellent durability for indoor and outdoor use.',
    recommendedCombos: [],
    imageUrl: '/materials/absolute-black.jpg',
  },
  {
    name: 'Black Galaxy',
    type: 'granite',
    brand: 'GLOBAL',
    colorTone: 'dark',
    primaryColors: ['black', 'gold'],
    texture: 'textured',
    pattern: 'Speckled',
    thickness: [18, 20],
    priceRange: { min: 220, max: 350, currency: 'INR', unit: 'per_sqft' },
    porosity: 'low',
    hardness: 6.5,
    heatResistance: 300,
    stainResistant: true,
    scratchResistant: true,
    suitableFor: ['kitchen', 'bathroom', 'outdoor'],
    indoorOnly: false,
    recommendedForLightBacksplash: false,
    inStock: true,
    stockQuantity: 25,
    leadTime: 5,
    slabSize: { length: 10, width: 6 },
    origin: 'Rajasthan',
    description: 'Stunning black granite with golden speckles that sparkle like stars. A dramatic choice for statement kitchens.',
    recommendedCombos: [],
    imageUrl: '/materials/black-galaxy.jpg',
  },
  {
    name: 'Titanium Gold',
    type: 'granite',
    brand: 'GLOBAL',
    colorTone: 'dark',
    primaryColors: ['black', 'gold', 'brown'],
    texture: 'textured',
    pattern: 'Veined',
    thickness: [18, 20],
    priceRange: { min: 280, max: 400, currency: 'INR', unit: 'per_sqft' },
    porosity: 'low',
    hardness: 6.5,
    heatResistance: 300,
    stainResistant: true,
    scratchResistant: true,
    suitableFor: ['kitchen', 'bathroom', 'outdoor'],
    indoorOnly: false,
    recommendedForLightBacksplash: false,
    inStock: true,
    stockQuantity: 18,
    leadTime: 7,
    slabSize: { length: 10, width: 6 },
    origin: 'Rajasthan',
    description: 'Exotic granite with dramatic gold and brown veining on a black base. Perfect for luxurious kitchen islands.',
    recommendedCombos: [],
    imageUrl: '/materials/titanium-gold.jpg',
  },
  // Granite - Light (South India)
  {
    name: 'White Galaxy',
    type: 'granite',
    brand: 'GLOBAL',
    colorTone: 'light',
    primaryColors: ['white', 'gray'],
    texture: 'textured',
    pattern: 'Speckled',
    thickness: [18, 20],
    priceRange: { min: 200, max: 300, currency: 'INR', unit: 'per_sqft' },
    porosity: 'medium',
    hardness: 6,
    heatResistance: 280,
    stainResistant: false,
    scratchResistant: true,
    suitableFor: ['kitchen', 'bathroom'],
    indoorOnly: true,
    recommendedForLightBacksplash: true,
    inStock: true,
    stockQuantity: 20,
    leadTime: 7,
    slabSize: { length: 10, width: 6 },
    origin: 'South India',
    description: 'Bright white granite with subtle grey speckles. Note: Requires sealing for stain protection. Great value for light kitchens.',
    recommendedCombos: [],
    imageUrl: '/materials/white-galaxy.jpg',
  },
  {
    name: 'Kashmir White',
    type: 'granite',
    brand: 'GLOBAL',
    colorTone: 'light',
    primaryColors: ['white', 'cream', 'gray'],
    texture: 'textured',
    pattern: 'Speckled',
    thickness: [18, 20],
    priceRange: { min: 220, max: 320, currency: 'INR', unit: 'per_sqft' },
    porosity: 'medium',
    hardness: 6,
    heatResistance: 280,
    stainResistant: false,
    scratchResistant: true,
    suitableFor: ['kitchen', 'bathroom'],
    indoorOnly: true,
    recommendedForLightBacksplash: true,
    inStock: true,
    stockQuantity: 15,
    leadTime: 7,
    slabSize: { length: 10, width: 6 },
    origin: 'South India',
    description: 'Elegant light granite with cream and gray tones. Perfect for traditional and transitional kitchens. Needs sealing.',
    recommendedCombos: [],
    imageUrl: '/materials/kashmir-white.jpg',
  },
  // Quartzite
  {
    name: 'Taj Mahal Quartzite',
    type: 'quartzite',
    brand: 'Imported',
    colorTone: 'light',
    primaryColors: ['white', 'cream', 'gold'],
    texture: 'veined',
    pattern: 'Calcutta',
    thickness: [20],
    priceRange: { min: 1200, max: 1800, currency: 'INR', unit: 'per_sqft' },
    porosity: 'low',
    hardness: 7.5,
    heatResistance: 400,
    stainResistant: true,
    scratchResistant: true,
    suitableFor: ['kitchen', 'bathroom', 'outdoor'],
    indoorOnly: false,
    recommendedForLightBacksplash: true,
    inStock: true,
    stockQuantity: 5,
    leadTime: 14,
    slabSize: { length: 10, width: 5 },
    origin: 'Brazil',
    description: 'Premium natural quartzite with the look of marble and the durability of granite. The ultimate choice for luxury kitchens.',
    recommendedCombos: [],
    imageUrl: '/materials/taj-mahal.jpg',
  },
  {
    name: 'White Macaubas',
    type: 'quartzite',
    brand: 'Imported',
    colorTone: 'light',
    primaryColors: ['white', 'gray'],
    texture: 'veined',
    pattern: 'Statuario',
    thickness: [20],
    priceRange: { min: 1000, max: 1500, currency: 'INR', unit: 'per_sqft' },
    porosity: 'low',
    hardness: 7.5,
    heatResistance: 400,
    stainResistant: true,
    scratchResistant: true,
    suitableFor: ['kitchen', 'bathroom', 'outdoor'],
    indoorOnly: false,
    recommendedForLightBacksplash: true,
    inStock: false,
    stockQuantity: 0,
    leadTime: 21,
    slabSize: { length: 10, width: 5 },
    origin: 'Brazil',
    description: 'Stunning white quartzite with bold grey veining. Natural stone with exceptional hardness and timeless beauty.',
    recommendedCombos: [],
    imageUrl: '/materials/white-macaubas.jpg',
  },
  // Onyx
  {
    name: 'Honey Onyx',
    type: 'onyx',
    brand: 'Imported',
    colorTone: 'light',
    primaryColors: ['honey', 'amber', 'cream'],
    texture: 'veined',
    pattern: 'Natural',
    thickness: [18, 20],
    priceRange: { min: 2000, max: 3500, currency: 'INR', unit: 'per_sqft' },
    porosity: 'medium',
    hardness: 4.5,
    heatResistance: 100,
    stainResistant: false,
    scratchResistant: false,
    suitableFor: ['backsplash', 'bathroom'],
    indoorOnly: true,
    recommendedForLightBacksplash: true,
    inStock: true,
    stockQuantity: 3,
    leadTime: 14,
    slabSize: { length: 8, width: 4 },
    origin: 'Other',
    description: 'Luxurious translucent onyx with warm honey tones. Perfect for backlit installations and feature walls. Requires careful maintenance.',
    recommendedCombos: [],
    imageUrl: '/materials/honey-onyx.jpg',
  },
  {
    name: 'White Onyx',
    type: 'onyx',
    brand: 'Imported',
    colorTone: 'light',
    primaryColors: ['white', 'cream'],
    texture: 'veined',
    pattern: 'Natural',
    thickness: [18, 20],
    priceRange: { min: 2500, max: 4000, currency: 'INR', unit: 'per_sqft' },
    porosity: 'medium',
    hardness: 4.5,
    heatResistance: 100,
    stainResistant: false,
    scratchResistant: false,
    suitableFor: ['backsplash', 'bathroom'],
    indoorOnly: true,
    recommendedForLightBacksplash: true,
    inStock: false,
    stockQuantity: 0,
    leadTime: 21,
    slabSize: { length: 8, width: 4 },
    origin: 'Other',
    description: 'Premium white onyx with delicate natural veining. Creates stunning visual impact especially when backlit. Best for low-traffic areas.',
    recommendedCombos: [],
    imageUrl: '/materials/white-onyx.jpg',
  },
  // Nano Slabs
  {
    name: 'Nano Statuario',
    type: 'nano_slab',
    brand: 'AGL',
    colorTone: 'light',
    primaryColors: ['white', 'gray'],
    texture: 'veined',
    pattern: 'Statuario',
    thickness: [12, 20],
    priceRange: { min: 450, max: 650, currency: 'INR', unit: 'per_sqft' },
    porosity: 'low',
    hardness: 8,
    heatResistance: 500,
    stainResistant: true,
    scratchResistant: true,
    suitableFor: ['kitchen', 'bathroom', 'backsplash'],
    indoorOnly: true,
    recommendedForLightBacksplash: true,
    inStock: true,
    stockQuantity: 12,
    leadTime: 5,
    slabSize: { length: 10, width: 5 },
    origin: undefined,
    description: 'Sintered stone with Statuario marble look. Superior heat and scratch resistance. Ideal for modern kitchens needing both beauty and performance.',
    recommendedCombos: [],
    imageUrl: '/materials/nano-statuario.jpg',
  },
  {
    name: 'Nano Calcutta',
    type: 'nano_slab',
    brand: 'Paradigm',
    colorTone: 'light',
    primaryColors: ['white', 'gold', 'gray'],
    texture: 'veined',
    pattern: 'Calcutta',
    thickness: [12, 20],
    priceRange: { min: 480, max: 680, currency: 'INR', unit: 'per_sqft' },
    porosity: 'low',
    hardness: 8,
    heatResistance: 500,
    stainResistant: true,
    scratchResistant: true,
    suitableFor: ['kitchen', 'bathroom', 'backsplash'],
    indoorOnly: true,
    recommendedForLightBacksplash: true,
    inStock: true,
    stockQuantity: 10,
    leadTime: 5,
    slabSize: { length: 10, width: 5 },
    origin: undefined,
    description: 'Sintered stone replicating Calcutta marble. Engineered for maximum durability while maintaining elegant aesthetics.',
    recommendedCombos: [],
    imageUrl: '/materials/nano-calcutta.jpg',
  },
  {
    name: 'Nano Absolute Black',
    type: 'nano_slab',
    brand: 'Qroz',
    colorTone: 'dark',
    primaryColors: ['black'],
    texture: 'plain',
    pattern: 'Plain',
    thickness: [12, 20],
    priceRange: { min: 380, max: 550, currency: 'INR', unit: 'per_sqft' },
    porosity: 'low',
    hardness: 8,
    heatResistance: 500,
    stainResistant: true,
    scratchResistant: true,
    suitableFor: ['kitchen', 'bathroom'],
    indoorOnly: true,
    recommendedForLightBacksplash: false,
    inStock: true,
    stockQuantity: 15,
    leadTime: 3,
    slabSize: { length: 10, width: 5 },
    origin: undefined,
    description: 'Ultra-durable sintered stone in pure black. Perfect for busy kitchens that demand low maintenance and high performance.',
    recommendedCombos: [],
    imageUrl: '/materials/nano-black.jpg',
  },
  // Composite Marble
  {
    name: 'Breton White',
    type: 'composite_marble',
    brand: 'Kalinga',
    colorTone: 'light',
    primaryColors: ['white', 'gray'],
    texture: 'veined',
    pattern: 'Statuario',
    thickness: [18, 20],
    priceRange: { min: 350, max: 500, currency: 'INR', unit: 'per_sqft' },
    porosity: 'low',
    hardness: 5.5,
    heatResistance: 120,
    stainResistant: true,
    scratchResistant: false,
    suitableFor: ['bathroom', 'backsplash'],
    indoorOnly: true,
    recommendedForLightBacksplash: true,
    inStock: true,
    stockQuantity: 20,
    leadTime: 3,
    slabSize: { length: 10, width: 5 },
    origin: undefined,
    description: 'Engineered marble composite with beautiful veining. Cost-effective alternative to natural marble for bathrooms and low-traffic areas.',
    recommendedCombos: [],
    imageUrl: '/materials/breton-white.jpg',
  },
];

// Convert database record to Material type
export function dbToMaterial(record: {
  id: string;
  name: string;
  type: string;
  brand: string;
  colorTone: string;
  primaryColors: string;
  texture: string;
  pattern: string;
  thickness: string;
  priceMin: number;
  priceMax: number;
  priceCurrency: string;
  priceUnit: string;
  porosity: string;
  hardness: number;
  heatResistance: number;
  stainResistant: boolean;
  scratchResistant: boolean;
  suitableFor: string;
  indoorOnly: boolean;
  recommendedForLightBacksplash: boolean;
  inStock: boolean;
  stockQuantity: number;
  leadTime: number;
  slabLength: number;
  slabWidth: number;
  origin: string | null;
  description: string;
  recommendedCombos: string;
  imageUrl: string | null;
}): Material {
  return {
    id: record.id,
    name: record.name,
    type: record.type as Material['type'],
    brand: record.brand as Material['brand'],
    colorTone: record.colorTone as Material['colorTone'],
    primaryColors: JSON.parse(record.primaryColors),
    texture: record.texture as Material['texture'],
    pattern: record.pattern,
    thickness: JSON.parse(record.thickness),
    priceRange: {
      min: record.priceMin,
      max: record.priceMax,
      currency: record.priceCurrency as 'INR',
      unit: record.priceUnit as 'per_sqft',
    },
    porosity: record.porosity as Material['porosity'],
    hardness: record.hardness,
    heatResistance: record.heatResistance,
    stainResistant: record.stainResistant,
    scratchResistant: record.scratchResistant,
    suitableFor: JSON.parse(record.suitableFor) as Material['suitableFor'],
    indoorOnly: record.indoorOnly,
    recommendedForLightBacksplash: record.recommendedForLightBacksplash,
    inStock: record.inStock,
    stockQuantity: record.stockQuantity,
    leadTime: record.leadTime,
    slabSize: { length: record.slabLength, width: record.slabWidth },
    origin: record.origin as Material['origin'] || undefined,
    description: record.description,
    recommendedCombos: JSON.parse(record.recommendedCombos),
    imageUrl: record.imageUrl || undefined,
  };
}

// Convert Material type to database record
export function materialToDb(material: Omit<Material, 'id'>) {
  return {
    name: material.name,
    type: material.type,
    brand: material.brand,
    colorTone: material.colorTone,
    primaryColors: JSON.stringify(material.primaryColors),
    texture: material.texture,
    pattern: material.pattern,
    thickness: JSON.stringify(material.thickness),
    priceMin: material.priceRange.min,
    priceMax: material.priceRange.max,
    priceCurrency: material.priceRange.currency,
    priceUnit: material.priceRange.unit,
    porosity: material.porosity,
    hardness: material.hardness,
    heatResistance: material.heatResistance,
    stainResistant: material.stainResistant,
    scratchResistant: material.scratchResistant,
    suitableFor: JSON.stringify(material.suitableFor),
    indoorOnly: material.indoorOnly,
    recommendedForLightBacksplash: material.recommendedForLightBacksplash,
    inStock: material.inStock,
    stockQuantity: material.stockQuantity,
    leadTime: material.leadTime,
    slabLength: material.slabSize.length,
    slabWidth: material.slabSize.width,
    origin: material.origin || null,
    description: material.description,
    recommendedCombos: JSON.stringify(material.recommendedCombos),
    imageUrl: material.imageUrl || null,
  };
}

// Seed database with sample materials
export async function seedMaterials() {
  const existingCount = await db.material.count();
  if (existingCount > 0) {
    console.log('Materials already seeded');
    return;
  }

  for (const material of sampleMaterials) {
    await db.material.create({
      data: materialToDb(material),
    });
  }
  console.log(`Seeded ${sampleMaterials.length} materials`);
}

// Get all materials
export async function getMaterials(filters?: MaterialFilters): Promise<Material[]> {
  const where: Record<string, unknown> = {};

  if (filters) {
    if (filters.type && filters.type.length > 0) {
      where.type = { in: filters.type };
    }
    if (filters.brand && filters.brand.length > 0) {
      where.brand = { in: filters.brand };
    }
    if (filters.colorTone && filters.colorTone.length > 0) {
      where.colorTone = { in: filters.colorTone };
    }
    if (filters.texture && filters.texture.length > 0) {
      where.texture = { in: filters.texture };
    }
    if (filters.priceMin !== undefined) {
      where.priceMin = { gte: filters.priceMin };
    }
    if (filters.priceMax !== undefined) {
      where.priceMax = { lte: filters.priceMax };
    }
    if (filters.inStock !== undefined) {
      where.inStock = filters.inStock;
    }
    if (filters.search) {
      where.OR = [
        { name: { contains: filters.search } },
        { description: { contains: filters.search } },
        { pattern: { contains: filters.search } },
      ];
    }
  }

  const records = await db.material.findMany({
    where,
    orderBy: { name: 'asc' },
  });

  return records.map(dbToMaterial);
}

// Get single material by ID
export async function getMaterialById(id: string): Promise<Material | null> {
  const record = await db.material.findUnique({
    where: { id },
  });

  return record ? dbToMaterial(record) : null;
}

// Create or update material
export async function upsertMaterial(id: string | null, material: Omit<Material, 'id'>): Promise<Material> {
  const data = materialToDb(material);

  if (id) {
    const record = await db.material.update({
      where: { id },
      data,
    });
    return dbToMaterial(record);
  } else {
    const record = await db.material.create({
      data,
    });
    return dbToMaterial(record);
  }
}

// Delete material
export async function deleteMaterial(id: string): Promise<void> {
  await db.material.delete({
    where: { id },
  });
}

// Get materials knowledge base for AI agent
export async function getMaterialsKnowledgeBase(): Promise<string> {
  const materials = await getMaterials();

  const knowledgeEntries = materials.map((m) => {
    const features = [];
    if (m.stainResistant) features.push('stain resistant');
    if (m.scratchResistant) features.push('scratch resistant');
    if (m.indoorOnly === false) features.push('suitable for outdoor');

    return `
**${m.name}** (${m.brand} ${m.type})
- Color: ${m.colorTone} (${m.primaryColors.join(', ')})
- Pattern: ${m.pattern} (${m.texture})
- Price: ₹${m.priceRange.min} - ₹${m.priceRange.max} per sq ft
- Features: ${features.join(', ')}
- Hardness: ${m.hardness}/10 Mohs
- Heat Resistance: Up to ${m.heatResistance}°C
- ${m.inStock ? `In Stock: ${m.stockQuantity} slabs` : 'Currently Out of Stock'}
- Best for: ${m.suitableFor.join(', ')}
${m.description}
`;
  });

  return knowledgeEntries.join('\n---\n');
}

// Get recommendations based on questionnaire data
export function getRecommendations(
  materials: Material[],
  questionnaireData: Partial<import('@/types').QuestionnaireData>
): MaterialRecommendation[] {
  const recommendations: MaterialRecommendation[] = materials.map((material) => {
    let score = 100;
    const reasons: string[] = [];

    // Check location (indoor/outdoor)
    if (questionnaireData.location === 'outdoor' && material.indoorOnly) {
      score -= 80;
    } else if (questionnaireData.location === 'outdoor' && !material.indoorOnly) {
      score += 20;
      reasons.push('Suitable for outdoor use');
    }

    // Check color preference
    if (questionnaireData.colorPreference === 'light' && material.colorTone === 'light') {
      score += 15;
      reasons.push('Matches your light color preference');
    } else if (questionnaireData.colorPreference === 'dark' && material.colorTone === 'dark') {
      score += 15;
      reasons.push('Matches your dark color preference');
    }

    // Check texture preference
    if (questionnaireData.texturePreference && questionnaireData.texturePreference !== 'any') {
      if (material.texture === questionnaireData.texturePreference) {
        score += 10;
        reasons.push(`Has the ${material.texture} texture you prefer`);
      }
    }

    // Check backsplash recommendation
    if (questionnaireData.backsplashChoice === 'same_material' && material.recommendedForLightBacksplash) {
      score += 10;
      reasons.push('Great for matching backsplash');
    }

    // Check brand preference
    if (questionnaireData.brandPreferences && questionnaireData.brandPreferences.length > 0) {
      if (questionnaireData.brandPreferences.includes(material.brand)) {
        score += 15;
        reasons.push(`${material.brand} brand as preferred`);
      }
    }

    // Check concerns
    if (questionnaireData.concerns) {
      for (const concern of questionnaireData.concerns) {
        if (concern === 'stain_resistance' && material.stainResistant) {
          score += 10;
          reasons.push('Stain resistant');
        }
        if (concern === 'heat_resistance' && material.heatResistance > 200) {
          score += 10;
          reasons.push('Excellent heat resistance');
        }
        if (concern === 'durability' && material.hardness >= 7) {
          score += 10;
          reasons.push('Highly durable');
        }
      }
    }

    // Kitchen layout bonus (island kitchens often want premium materials)
    if (questionnaireData.kitchenLayout === 'island') {
      if (material.type === 'quartz' || material.type === 'quartzite') {
        score += 10;
        reasons.push('Premium choice for island kitchen');
      }
    }

    // Budget consciousness
    if (questionnaireData.whatMattersMost?.includes('price')) {
      if (material.priceRange.max < 400) {
        score += 15;
        reasons.push('Budget-friendly option');
      }
    }

    // Quality consciousness
    if (questionnaireData.whatMattersMost?.includes('quality')) {
      if (material.type === 'quartzite' || (material.type === 'quartz' && material.priceRange.min > 600)) {
        score += 15;
        reasons.push('Premium quality material');
      }
    }

    // Timeline urgency
    if (questionnaireData.timeline === 'within_1_week') {
      if (material.inStock && material.leadTime <= 7) {
        score += 20;
        reasons.push('In stock for quick delivery');
      }
    }

    // Ensure score doesn't go below 0
    score = Math.max(0, score);

    return { material, score, reasons };
  });

  // Sort by score descending
  return recommendations.sort((a, b) => b.score - a.score);
}
