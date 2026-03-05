# Deployment & Customization Guide

## 1. 🌐 DEPLOYMENT OPTIONS

### Option A: Full Next.js Deployment (Recommended)
Deploy the entire project to get the chatbot working:

**Hosting Platforms:**
- **Vercel** (easiest - free tier available)
- **Netlify** (with functions)
- **Railway** (great for databases)
- **Your own server** (VPS, AWS, etc.)

**Steps for Vercel:**
```bash
# 1. Push code to GitHub
git init
git add .
git commit -m "Initial commit"
git push origin main

# 2. Connect to Vercel
# Go to vercel.com → Import project → Select your repo

# 3. Deploy
# Vercel auto-detects Next.js and deploys
```

### Option B: Static Export (Limited - No Chatbot)
If you only need the questionnaire:
```bash
# In next.config.ts, add:
output: 'export'

# Then run:
bun run build
# Static files will be in /out folder
```
⚠️ **Note**: Chatbot won't work with static export - it needs a backend server.

---

## 2. 📥 DOWNLOADING YOUR PROJECT

Your project is already in `/home/z/my-project/`. Here's how to use it:

### Option 1: Copy Entire Project
The project is self-contained. Copy these essential files/folders:

```
src/
├── app/              # Pages and API routes
├── components/       # UI components
├── lib/              # Business logic
└── types/            # TypeScript types
prisma/               # Database schema
package.json          # Dependencies
```

### Option 2: Export for Deployment
```bash
# Create a deployment zip
cd /home/z/my-project
zip -r marble-granite-app.zip \
  src/ \
  prisma/ \
  public/ \
  package.json \
  next.config.ts \
  tailwind.config.ts \
  tsconfig.json \
  -x "node_modules/*" -x ".next/*"
```

---

## 3. 🔧 HOW TO CUSTOMIZE THE CHATBOT

### A. Edit the System Prompt (Personality & Knowledge)

**File:** `src/lib/ai-agent.ts` (lines 17-93)

```typescript
const SALES_AGENT_SYSTEM_PROMPT = `You are an expert sales consultant...
// Edit this to change:
// - Bot name (currently "Stone Specialist")
// - Company name (currently "Marble & Granite Studio")
// - Product knowledge
// - Conversation style
// - Pricing information
`;
```

**Example Customization:**
```typescript
const SALES_AGENT_SYSTEM_PROMPT = `You are a friendly assistant named "Granite Guide" 
working for "Nipun's Marble & Granite Emporium".

## Your Personality
- Warm and welcoming
- Use occasional Hindi phrases like "Namaste" and "Ji"
- Be enthusiastic about our materials

## Products We Specialize In
- Rajasthan Black Granite (our signature)
- Imported Italian Marble
- AGL Quartz Collection
...`;
```

### B. Edit Quick Answers

**File:** `src/lib/ai-agent.ts` (lines 240-276)

```typescript
export function getQuickAnswer(question: string): string | null {
  const q = question.toLowerCase();

  // Add your custom quick answers:
  if (q.includes('showroom') || q.includes('visit')) {
    return 'Our showroom is located at [YOUR ADDRESS]. We are open Mon-Sat, 10 AM to 7 PM. Would you like to schedule a visit?';
  }
  
  if (q.includes('delivery') || q.includes('installation')) {
    return 'We deliver within 3-7 days for in-stock items. Installation takes 1-2 days depending on complexity.';
  }
  
  // ... more custom answers
}
```

### C. Add/Edit Materials in Database

**File:** `src/lib/products.ts` (lines 5-527)

```typescript
export const sampleMaterials = [
  {
    name: 'Your Custom Granite',
    type: 'granite',
    brand: 'GLOBAL',
    colorTone: 'dark',
    priceRange: { min: 250, max: 450, currency: 'INR', unit: 'per_sqft' },
    // ... other properties
  },
  // Add more materials...
];
```

### D. Change Chat Window Appearance

**File:** `src/components/chat/ChatWindow.tsx`

```typescript
// Change colors, size, welcome message, quick questions

const quickQuestions = [
  "What's your best selling material?",  // Custom questions
  "Do you offer installation?",
  "What are your business hours?",
];
```

### E. Modify Lead Scoring Weights

**File:** `src/lib/leadScoring.ts` (lines 12-41)

```typescript
const SCORING = {
  money: {
    islandKitchen: 15,      // Adjust these values
    newConstruction: 10,
    // Add more indicators...
  },
  // ...
};
```

---

## 4. 🚀 QUICK CUSTOMIZATION CHECKLIST

| What to Change | File | Line |
|---------------|------|------|
| Bot name & company | `src/lib/ai-agent.ts` | 17 |
| Product knowledge | `src/lib/ai-agent.ts` | 25-93 |
| Quick answers | `src/lib/ai-agent.ts` | 240-276 |
| Material catalog | `src/lib/products.ts` | 5-527 |
| Chat appearance | `src/components/chat/ChatWindow.tsx` | All |
| Welcome message | `src/components/chat/ChatWindow.tsx` | 18-23 |
| Lead scoring | `src/lib/leadScoring.ts` | 12-41 |
| Questionnaire steps | `src/components/questionnaire/steps/` | Each file |

---

## 5. 📱 TESTING BEFORE DEPLOYMENT

```bash
# Start local server
bun run dev

# Test the chatbot
# Go to http://localhost:3000
# Click "Talk to Expert" tab
# Ask questions to verify responses

# Check lint
bun run lint

# Build for production
bun run build
```

---

## 6. ⚠️ IMPORTANT NOTES

1. **Chatbot requires backend** - Won't work on static hosting (GitHub Pages, basic S3, etc.)

2. **Database needed** - SQLite works for small deployments, consider PostgreSQL for production

3. **API costs** - The chatbot uses AI tokens. Monitor usage if you have many visitors.

4. **Custom domain** - After deployment on Vercel, you can add your own domain (e.g., www.yourcompany.com)

---

## Need Help With:
- [ ] Deploying to a specific platform?
- [ ] Adding more materials to the catalog?
- [ ] Changing the questionnaire questions?
- [ ] Adding a specific feature?

Just let me know!
