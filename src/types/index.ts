// Material Types
export type MaterialType = 'granite' | 'quartz' | 'quartzite' | 'onyx' | 'nano_slab' | 'composite_marble';
export type MaterialBrand = 'AGL' | 'Paradigm' | 'Qroz' | 'Kalinga' | 'GLOBAL' | 'Imported';
export type ColorTone = 'light' | 'dark' | 'medium';
export type TextureType = 'plain' | 'textured' | 'veined';
export type Porosity = 'low' | 'medium' | 'high';
export type MaterialOrigin = 'Rajasthan' | 'South India' | 'Italy' | 'Brazil' | 'Other';

export interface Material {
  id: string;
  name: string;
  type: MaterialType;
  brand: MaterialBrand;
  
  // Color properties
  colorTone: ColorTone;
  primaryColors: string[];
  
  // Visual properties
  texture: TextureType;
  pattern: string;
  
  // Specifications
  thickness: number[];
  priceRange: {
    min: number;
    max: number;
    currency: 'INR';
    unit: 'per_sqft';
  };
  
  // Technical specs
  porosity: Porosity;
  hardness: number;
  heatResistance: number;
  stainResistant: boolean;
  scratchResistant: boolean;
  
  // Suitability
  suitableFor: ('kitchen' | 'bathroom' | 'outdoor' | 'backsplash')[];
  indoorOnly: boolean;
  recommendedForLightBacksplash: boolean;
  
  // Availability
  inStock: boolean;
  stockQuantity: number;
  leadTime: number;
  slabSize: { length: number; width: number; };
  
  // Origin
  origin?: MaterialOrigin;
  
  // Marketing
  description: string;
  recommendedCombos: string[];
  imageUrl?: string;
}

// Lead Types
export type LeadClassification = 'HOT' | 'WARM' | 'COOL' | 'COLD';
export type BuyerType = 'brand_conscious' | 'price_conscious' | 'quality_conscious' | 'design_conscious' | 'exploring';
export type Urgency = 'immediate' | 'short_term' | 'medium_term' | 'exploring';
export type LeadStatus = 'new' | 'contacted' | 'qualified' | 'converted' | 'lost';
export type LeadSource = 'questionnaire' | 'chat' | 'manual';

export interface LeadScore {
  money: number;
  authority: number;
  need: number;
  total: number;
  classification: LeadClassification;
  buyerType: BuyerType;
  urgency: Urgency;
}

export interface Lead {
  id: string;
  name?: string;
  phone?: string;
  email?: string;
  questionnaireData: QuestionnaireData;
  moneyScore: number;
  authorityScore: number;
  needScore: number;
  totalScore: number;
  classification: LeadClassification;
  buyerType: BuyerType;
  urgency: Urgency;
  recommendedMaterials: string[];
  status: LeadStatus;
  source: LeadSource;
  notes?: string;
  createdAt: Date;
  updatedAt: Date;
}

// Questionnaire Types
export type IndoorOutdoor = 'indoor' | 'outdoor';
export type ColorPreference = 'light' | 'dark' | 'no_preference';
export type ShutterStatus = 'finalized' | 'not_finalized' | 'in_production';
export type DesignTone = 'contrast' | 'same_tone' | 'open_to_suggestions';
export type KitchenLayout = 'l_shape' | 'u_shape' | 'straight' | 'island' | 'parallel' | 'other';
export type BacksplashChoice = 'same_material' | 'different_material' | 'not_decided';
export type Timeline = 'within_1_week' | 'within_2_4_weeks' | 'within_1_2_months' | 'within_3_months' | 'just_exploring';
export type ProjectType = 'new_construction' | 'renovation' | 'just_exploring';
export type WhatMattersMost = 'brand' | 'price' | 'quality' | 'design' | 'durability';
export type ContactPreference = 'whatsapp' | 'call' | 'email' | 'showroom_visit';

export interface QuestionnaireData {
  // Step 2: Indoor/Outdoor
  location?: IndoorOutdoor;
  
  // Step 3: Color Preference
  colorPreference?: ColorPreference;
  
  // Step 4: Contact Number
  contactNumber?: string;
  
  // Step 5: Texture Preference
  texturePreference?: TextureType | 'any';
  
  // Step 6: Shutter Status
  shutterStatus?: ShutterStatus;
  
  // Step 7: Design Tone
  designTone?: DesignTone;
  
  // Step 8: Kitchen Layout
  kitchenLayout?: KitchenLayout;
  otherLayoutDescription?: string;
  
  // Step 9: Backsplash
  backsplashChoice?: BacksplashChoice;
  backsplashMaterialType?: MaterialType;
  
  // Step 10: Timeline
  timeline?: Timeline;
  
  // Step 11: Project Type
  projectType?: ProjectType;
  
  // Step 12: What Matters Most
  whatMattersMost?: WhatMattersMost[];
  
  // Step 13: Brand Preference
  brandPreferences?: MaterialBrand[];
  
  // Step 14: Professional Connection
  hasContractor?: boolean;
  contractorContact?: string;
  
  // Step 15: Kitchen Drawing
  hasDrawing?: boolean;
  drawingUrl?: string;
  
  // Step 16: Concerns
  concerns?: string[];
  
  // Step 17: Contact Preference
  contactPreference?: ContactPreference;
  email?: string;
  name?: string;
  
  // Metadata
  currentStep?: number;
  completedAt?: Date;
}

// Chat Types
export interface ChatMessage {
  id: string;
  role: 'user' | 'assistant' | 'system';
  content: string;
  intent?: string;
  materialsMentioned?: string[];
  createdAt: Date;
}

export interface ChatSession {
  sessionId: string;
  leadId?: string;
  messages: ChatMessage[];
}

// API Response Types
export interface ApiResponse<T> {
  success: boolean;
  data?: T;
  error?: string;
}

// Material Filter Types
export interface MaterialFilters {
  type?: MaterialType[];
  brand?: MaterialBrand[];
  colorTone?: ColorTone[];
  texture?: TextureType[];
  priceMin?: number;
  priceMax?: number;
  suitableFor?: string[];
  inStock?: boolean;
  search?: string;
}

// Recommendation Types
export interface MaterialRecommendation {
  material: Material;
  score: number;
  reasons: string[];
}

// Step Component Props
export interface StepProps {
  data: Partial<QuestionnaireData>;
  onUpdate: (data: Partial<QuestionnaireData>) => void;
  onNext: () => void;
  onPrev: () => void;
  isFirstStep: boolean;
  isLastStep: boolean;
}

// Admin Dashboard Types
export interface DashboardStats {
  totalLeads: number;
  hotLeads: number;
  warmLeads: number;
  coolLeads: number;
  coldLeads: number;
  newLeadsToday: number;
  conversionRate: number;
}
