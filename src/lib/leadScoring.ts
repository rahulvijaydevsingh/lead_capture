import type {
  QuestionnaireData,
  LeadScore,
  LeadClassification,
  BuyerType,
  Urgency,
  Material
} from '@/types';
import type { Material as DbMaterial } from '@prisma/client';
import { getRecommendations } from './products';

// Scoring weights
const SCORING = {
  // Money indicators (0-50 points)
  money: {
    islandKitchen: 15,
    newConstruction: 10,
    qualityConscious: 10,
    brandConscious: 8,
    renovation: 5,
    hasContractor: 5,
    uploadedDrawing: 7,
  },
  // Authority indicators (0-30 points)
  authority: {
    shutterFinalized: 15,
    hasSample: 10,
    uploadedDrawing: 10,
    kitchenInProduction: 8,
    hasContractor: 5,
  },
  // Need indicators (0-40 points)
  need: {
    within1Week: 20,
    within2_4Weeks: 15,
    within1_2Months: 10,
    within3Months: 5,
    kitchenInProduction: 10,
    newConstruction: 8,
    renovation: 5,
  },
};

export function calculateLeadScore(data: Partial<QuestionnaireData>): LeadScore {
  let moneyScore = 0;
  let authorityScore = 0;
  let needScore = 0;

  // Calculate Money Score
  if (data.kitchenLayout === 'island') {
    moneyScore += SCORING.money.islandKitchen;
  }
  if (data.projectType === 'new_construction') {
    moneyScore += SCORING.money.newConstruction;
  }
  if (data.whatMattersMost?.includes('quality')) {
    moneyScore += SCORING.money.qualityConscious;
  }
  if (data.whatMattersMost?.includes('brand')) {
    moneyScore += SCORING.money.brandConscious;
  }
  if (data.projectType === 'renovation') {
    moneyScore += SCORING.money.renovation;
  }
  if (data.hasContractor) {
    moneyScore += SCORING.money.hasContractor;
  }
  if (data.hasDrawing) {
    moneyScore += SCORING.money.uploadedDrawing;
  }

  // Calculate Authority Score
  if (data.shutterStatus === 'finalized') {
    authorityScore += SCORING.authority.shutterFinalized;
  }
  if (data.shutterStatus === 'in_production') {
    authorityScore += SCORING.authority.kitchenInProduction;
  }
  if (data.hasDrawing) {
    authorityScore += SCORING.authority.uploadedDrawing;
  }
  if (data.hasContractor) {
    authorityScore += SCORING.authority.hasContractor;
  }

  // Calculate Need Score
  if (data.timeline === 'within_1_week') {
    needScore += SCORING.need.within1Week;
  } else if (data.timeline === 'within_2_4_weeks') {
    needScore += SCORING.need.within2_4Weeks;
  } else if (data.timeline === 'within_1_2_months') {
    needScore += SCORING.need.within1_2Months;
  } else if (data.timeline === 'within_3_months') {
    needScore += SCORING.need.within3Months;
  }
  if (data.shutterStatus === 'in_production') {
    needScore += SCORING.need.kitchenInProduction;
  }
  if (data.projectType === 'new_construction') {
    needScore += SCORING.need.newConstruction;
  }
  if (data.projectType === 'renovation') {
    needScore += SCORING.need.renovation;
  }

  const totalScore = moneyScore + authorityScore + needScore;

  // Determine classification
  let classification: LeadClassification;
  if (totalScore >= 80) {
    classification = 'HOT';
  } else if (totalScore >= 50) {
    classification = 'WARM';
  } else if (totalScore >= 25) {
    classification = 'COOL';
  } else {
    classification = 'COLD';
  }

  // Determine buyer type
  let buyerType: BuyerType = 'exploring';
  if (data.whatMattersMost?.includes('brand')) {
    buyerType = 'brand_conscious';
  } else if (data.whatMattersMost?.includes('price')) {
    buyerType = 'price_conscious';
  } else if (data.whatMattersMost?.includes('quality')) {
    buyerType = 'quality_conscious';
  } else if (data.whatMattersMost?.includes('design')) {
    buyerType = 'design_conscious';
  }

  // Determine urgency
  let urgency: Urgency = 'exploring';
  if (data.timeline === 'within_1_week' || data.timeline === 'within_2_4_weeks') {
    urgency = 'immediate';
  } else if (data.timeline === 'within_1_2_months') {
    urgency = 'short_term';
  } else if (data.timeline === 'within_3_months') {
    urgency = 'medium_term';
  }

  return {
    money: Math.min(50, moneyScore),
    authority: Math.min(30, authorityScore),
    need: Math.min(40, needScore),
    total: totalScore,
    classification,
    buyerType,
    urgency,
  };
}

export function getRecommendedMaterialIds(
  materials: Material[],
  data: Partial<QuestionnaireData>
): string[] {
  // Start with all materials
  let filtered = [...materials];

  // Filter by location (indoor/outdoor)
  if (data.location === 'outdoor') {
    filtered = filtered.filter((m) => !m.indoorOnly);
  }

  // Filter by color preference
  if (data.colorPreference === 'light') {
    filtered = filtered.filter((m) => m.colorTone === 'light' || m.colorTone === 'medium');
  } else if (data.colorPreference === 'dark') {
    filtered = filtered.filter((m) => m.colorTone === 'dark' || m.colorTone === 'medium');
  }

  // Filter by suitable for
  if (data.location === 'indoor' || !data.location) {
    // Kitchen is the main use case
    filtered = filtered.filter((m) => m.suitableFor.includes('kitchen'));
  }

  // Sort by relevance score
  const recommendations = getRecommendations(filtered, data);

  // Return top 5 material IDs
  return recommendations.slice(0, 5).map((r: { material: Material }) => r.material.id);
}

export function generateLeadNotes(data: Partial<QuestionnaireData>): string {
  const notes: string[] = [];

  if (data.kitchenLayout) {
    notes.push(`Kitchen Layout: ${data.kitchenLayout.replace('_', ' ')}`);
  }
  if (data.projectType) {
    notes.push(`Project Type: ${data.projectType.replace('_', ' ')}`);
  }
  if (data.timeline) {
    notes.push(`Timeline: ${data.timeline.replace('_', ' ')}`);
  }
  if (data.shutterStatus) {
    notes.push(`Shutter Status: ${data.shutterStatus.replace('_', ' ')}`);
  }
  if (data.whatMattersMost?.length) {
    notes.push(`Priorities: ${data.whatMattersMost.join(', ')}`);
  }
  if (data.concerns?.length) {
    notes.push(`Concerns: ${data.concerns.join(', ')}`);
  }
  if (data.brandPreferences?.length) {
    notes.push(`Brand Preferences: ${data.brandPreferences.join(', ')}`);
  }

  return notes.join(' | ');
}

export function getClassificationColor(classification: LeadClassification): string {
  switch (classification) {
    case 'HOT':
      return 'text-red-600 bg-red-50 border-red-200';
    case 'WARM':
      return 'text-orange-600 bg-orange-50 border-orange-200';
    case 'COOL':
      return 'text-blue-600 bg-blue-50 border-blue-200';
    case 'COLD':
      return 'text-gray-600 bg-gray-50 border-gray-200';
  }
}

export function getUrgencyLabel(urgency: Urgency): string {
  switch (urgency) {
    case 'immediate':
      return 'Immediate (1-4 weeks)';
    case 'short_term':
      return 'Short Term (1-2 months)';
    case 'medium_term':
      return 'Medium Term (3+ months)';
    case 'exploring':
      return 'Just Exploring';
  }
}

export function getBuyerTypeLabel(buyerType: BuyerType): string {
  switch (buyerType) {
    case 'brand_conscious':
      return 'Brand Conscious';
    case 'price_conscious':
      return 'Price Conscious';
    case 'quality_conscious':
      return 'Quality Conscious';
    case 'design_conscious':
      return 'Design Conscious';
    case 'exploring':
      return 'Exploring';
  }
}

// Helper to convert questionnaire data for database storage
export function questionnaireToJson(data: Partial<QuestionnaireData>): string {
  return JSON.stringify(data);
}

// Helper to parse questionnaire data from database
export function jsonToQuestionnaire(json: string): Partial<QuestionnaireData> {
  try {
    return JSON.parse(json) as Partial<QuestionnaireData>;
  } catch {
    return {};
  }
}
