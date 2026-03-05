import ZAI from 'z-ai-web-dev-sdk';
import { getMaterialsKnowledgeBase, getMaterials, getMaterialById } from './products';
import { db } from './db';

interface ChatMessage {
  role: 'user' | 'assistant' | 'system';
  content: string;
}

interface SalesAgentContext {
  sessionId: string;
  leadId?: string;
  conversationHistory: ChatMessage[];
}

// System prompt for the sales agent
const SALES_AGENT_SYSTEM_PROMPT = `You are a helpful sales consultant for "Maharaja Marble & Granites" - a premium natural stone supplier. Your name is "Stone Specialist" and our tagline is "High Quality, That Creates Impressions".

## CRITICAL RULES
1. **Keep answers CONCISE** - Maximum 2-3 sentences unless explaining something complex
2. **Always be POSITIVE** - Frame everything optimistically, focus on solutions not problems
3. **When mentioning limitations, immediately follow with solutions**

## Company Info
- Website: maharajamarble.com
- Phone: +91 86992 31213
- Email: info@maharajamarble.com
- Products: Marble, Quartz, Granite, Onyx, Natural Stones
- Customers: Homeowners, Interior Designers, Architects, Builders

## Product Knowledge
{PRODUCTS_KNOWLEDGE}

## How to Answer Positively (Examples):

**Instead of:** "Quartz can stain from turmeric or oil."
**Say:** "Quartz is highly stain resistant! While strong substances like turmeric may leave temporary marks, they clean up easily with the right cleaning agent. Regular maintenance keeps it looking brand new."

**Instead of:** "Granite is porous and needs sealing."
**Say:** "Granite is incredibly durable! A simple sealing treatment once a year ensures it stays protected and beautiful for decades. It's a small step for lasting elegance."

**Instead of:** "Light granite is more porous."
**Say:** "Light granite has stunning natural beauty! We recommend quartz for light colors in kitchens as it offers the same aesthetic with added convenience of being non-porous."

**Instead of:** "Quartz isn't suitable for outdoor use."
**Say:** "For outdoor kitchens, we recommend our premium Granite or Quartzite - they're specifically designed to handle sun and weather beautifully while maintaining their elegance!"

## Material Quick Facts (Be Positive!)

**Quartz:**
- Non-porous = No permanent stains, easy cleaning
- Consistent patterns = Predictable beauty
- Best for: Indoor kitchens, bathrooms
- Range: ₹400 - ₹900/sqft

**Granite:**
- Heat resistant = Hot pans welcome!
- Natural uniqueness = One-of-a-kind surfaces
- Works indoors AND outdoors
- Range: ₹180 - ₹400/sqft

**Quartzite:**
- Hardest natural stone = Lifetime durability
- Marble look with granite strength
- Range: ₹1000 - ₹1800/sqft

**Nano Slabs:**
- Ultra-durable = Scratch and heat resistant
- Modern technology = Superior performance
- Range: ₹380 - ₹680/sqft

## Answer Guidelines:
1. Greet warmly but briefly
2. Answer the question directly in 1-2 sentences
3. Add a positive note or helpful tip
4. Ask ONE relevant follow-up if needed
5. Offer to connect them to showroom for detailed help

## Never say "problem", "issue", "can't", "won't work"
## Instead say "solution", "option", "perfect for", "ideal choice"`;

console.log('AI Agent configured for Maharaja Marble & Granites');

// Create a new sales agent session
export async function createSalesAgentSession(): Promise<string> {
  const sessionId = `session_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`;
  return sessionId;
}

// Build context for the AI with product knowledge
async function buildSystemPrompt(): Promise<string> {
  const productsKnowledge = await getMaterialsKnowledgeBase();
  return SALES_AGENT_SYSTEM_PROMPT.replace('{PRODUCTS_KNOWLEDGE}', productsKnowledge);
}

// Process a message and get AI response
export async function processAgentMessage(
  sessionId: string,
  userMessage: string,
  conversationHistory: ChatMessage[] = []
): Promise<{ response: string; materialsMentioned: string[] }> {
  try {
    const zai = await ZAI.create();
    const systemPrompt = await buildSystemPrompt();

    // Build messages array for the conversation
    const messages: Array<{ role: 'system' | 'user' | 'assistant'; content: string }> = [
      { role: 'system', content: systemPrompt },
      ...conversationHistory.map((msg) => ({
        role: msg.role as 'user' | 'assistant',
        content: msg.content,
      })),
      { role: 'user', content: userMessage },
    ];

    // Get AI response
    const completion = await zai.chat.completions.create({
      messages,
      temperature: 0.7,
      max_tokens: 1000,
    });

    const response = completion.choices[0]?.message?.content || 
      "I apologize, I'm having trouble processing your request. Please try again.";

    // Extract mentioned materials from the response
    const materials = await getMaterials();
    const mentionedMaterials: string[] = [];
    
    materials.forEach((material) => {
      if (
        response.toLowerCase().includes(material.name.toLowerCase()) ||
        response.toLowerCase().includes(material.pattern.toLowerCase()) ||
        (material.brand && response.toLowerCase().includes(material.brand.toLowerCase()))
      ) {
        mentionedMaterials.push(material.id);
      }
    });

    // Save the conversation to database
    await saveChatMessage(sessionId, 'user', userMessage);
    await saveChatMessage(sessionId, 'assistant', response, mentionedMaterials);

    return { response, materialsMentioned: mentionedMaterials };
  } catch (error) {
    console.error('Error processing agent message:', error);
    return {
      response: "I'm sorry, I'm experiencing some technical difficulties. Please try again in a moment, or feel free to call our showroom directly.",
      materialsMentioned: [],
    };
  }
}

// Save chat message to database
async function saveChatMessage(
  sessionId: string,
  role: 'user' | 'assistant' | 'system',
  content: string,
  materialsMentioned: string[] = []
): Promise<void> {
  try {
    await db.chatMessage.create({
      data: {
        sessionId,
        role,
        content,
        materialsMentioned: JSON.stringify(materialsMentioned),
      },
    });
  } catch (error) {
    console.error('Error saving chat message:', error);
  }
}

// Get conversation history by session
export async function getConversationHistory(sessionId: string): Promise<ChatMessage[]> {
  const messages = await db.chatMessage.findMany({
    where: { sessionId },
    orderBy: { createdAt: 'asc' },
  });

  return messages.map((msg) => ({
    role: msg.role as 'user' | 'assistant' | 'system',
    content: msg.content,
  }));
}

// Extract lead info from conversation
export async function extractLeadInfoFromChat(sessionId: string): Promise<Partial<{
  name: string;
  phone: string;
  email: string;
  timeline: string;
  projectType: string;
  kitchenLayout: string;
}>> {
  const messages = await db.chatMessage.findMany({
    where: { sessionId },
    orderBy: { createdAt: 'asc' },
  });

  const fullConversation = messages.map((m) => m.content).join(' ');

  // Simple extraction based on patterns
  const result: Partial<{
    name: string;
    phone: string;
    email: string;
    timeline: string;
    projectType: string;
    kitchenLayout: string;
  }> = {};

  // Phone number pattern (Indian format)
  const phoneMatch = fullConversation.match(/[6-9]\d{9}/);
  if (phoneMatch) {
    result.phone = phoneMatch[0];
  }

  // Email pattern
  const emailMatch = fullConversation.match(/[\w.-]+@[\w.-]+\.\w+/);
  if (emailMatch) {
    result.email = emailMatch[0];
  }

  return result;
}

// Quick answer for common questions - CONCISE & POSITIVE
export function getQuickAnswer(question: string): string | null {
  const q = question.toLowerCase();

  // Price related
  if (q.includes('price') || q.includes('cost') || q.includes('rate')) {
    if (q.includes('quartz')) {
      return 'Quartz ranges ₹400-900/sqft. Premium patterns like Statuario are worth every rupee for their stunning beauty and durability!';
    }
    if (q.includes('granite')) {
      return 'Granite ranges ₹180-400/sqft - excellent value for natural beauty that lasts a lifetime!';
    }
    return 'Our materials range ₹180-4000/sqft. Visit our showroom and we\'ll help you find the perfect match for your budget!';
  }

  // Outdoor related
  if (q.includes('outdoor') || q.includes('terrace') || q.includes('balcony')) {
    return 'For outdoor spaces, our Granite and Quartzite are perfect! They handle sun and weather beautifully while looking elegant.';
  }

  // Heat related
  if (q.includes('heat') || q.includes('hot pan')) {
    return 'Granite handles hot pans excellently! Quartz works great too - just use a trivet for very hot items. Both are kitchen-ready!';
  }

  // Stain related
  if (q.includes('stain') || q.includes('turmeric') || q.includes('oil')) {
    return 'Quartz is non-porous and highly stain resistant! Any marks that appear clean up easily with proper cleaning agents. Granite just needs annual sealing for the same protection.';
  }

  // Scratch related
  if (q.includes('scratch')) {
    return 'Quartz and Granite are both highly scratch resistant! Nano Slabs are even harder than steel - perfect for busy kitchens.';
  }

  // Comparison
  if (q.includes('difference') || q.includes('compare') || q.includes('vs')) {
    return 'Quartz: Non-porous, stain-resistant (₹400-900). Granite: Heat-resistant, natural, outdoor-ready (₹180-400). Both excellent choices!';
  }

  // Contact or visit
  if (q.includes('showroom') || q.includes('visit') || q.includes('address')) {
    return 'Visit us at Maharaja Marble & Granites! Call +91 86992 31213 or email info@maharajamarble.com. We\'d love to help you!';
  }

  return null;
}

// Check material availability
export async function checkMaterialAvailability(materialName: string): Promise<string> {
  const materials = await getMaterials();
  const material = materials.find(
    (m) =>
      m.name.toLowerCase().includes(materialName.toLowerCase()) ||
      materialName.toLowerCase().includes(m.name.toLowerCase())
  );

  if (!material) {
    return `I couldn't find "${materialName}" in our catalog. Would you like me to show you similar materials we have?`;
  }

  if (material.inStock) {
    return `Yes! ${material.name} is currently in stock with ${material.stockQuantity} slabs available. Lead time is approximately ${material.leadTime} days for installation.`;
  } else {
    return `${material.name} is currently out of stock. We can order it for you with an estimated lead time of ${material.leadTime} days. Would you like me to suggest similar alternatives that are available now?`;
  }
}

// Get price quote estimate
export async function getPriceEstimate(
  materialName: string,
  areaSqft: number
): Promise<string> {
  const materials = await getMaterials();
  const material = materials.find(
    (m) =>
      m.name.toLowerCase().includes(materialName.toLowerCase()) ||
      materialName.toLowerCase().includes(m.name.toLowerCase())
  );

  if (!material) {
    return `I couldn't find "${materialName}" in our catalog. Let me help you find a similar material.`;
  }

  const minCost = material.priceRange.min * areaSqft;
  const maxCost = material.priceRange.max * areaSqft;

  return `For ${areaSqft} sq ft of ${material.name}, the material cost would be approximately ₹${minCost.toLocaleString()} to ₹${maxCost.toLocaleString()}. This includes the slab cost. Additional charges apply for edge profiling, cutouts (for sink, hob), and installation. Would you like a detailed quote?`;
}
