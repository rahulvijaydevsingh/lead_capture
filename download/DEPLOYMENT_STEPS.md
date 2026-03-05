# 🚀 Deployment Guide for Maharaja Marble & Granites Website

## 📋 QUICK OVERVIEW

This is a **Next.js application** with:
- Lead Qualifier Questionnaire (Material Selector)
- AI Chatbot (Stone Specialist)
- Product Database
- Lead Scoring System

**Important:** The chatbot requires a **backend server** - it won't work on static-only hosting.

---

## 🎯 DEPLOYMENT OPTIONS

### Option A: Vercel (RECOMMENDED - Free & Easiest)

**Best for:** Quick deployment, free tier, automatic HTTPS

#### Step-by-Step:

1. **Create GitHub Account** (if you don't have one)
   - Go to github.com
   - Sign up for free

2. **Create New Repository**
   - Click "New Repository"
   - Name it: `maharaja-marble-app`
   - Make it Private or Public
   - Don't initialize with README

3. **Download Your Project Files**
   - I'll provide a zip file below
   - Extract it on your computer

4. **Push to GitHub**
   ```bash
   # In your extracted folder, open terminal/command prompt:
   git init
   git add .
   git commit -m "Maharaja Marble App"
   git branch -M main
   git remote add origin https://github.com/YOUR_USERNAME/maharaja-marble-app.git
   git push -u origin main
   ```

5. **Deploy on Vercel**
   - Go to vercel.com
   - Sign up with GitHub
   - Click "Add New Project"
   - Select your repository
   - Click "Deploy"
   - Wait 2-3 minutes
   - Done! You'll get a URL like: `maharaja-marble-app.vercel.app`

6. **Add Custom Domain** (Optional)
   - In Vercel dashboard, go to Settings → Domains
   - Add your domain (e.g., `app.maharajamarble.com`)
   - Update DNS records as instructed

---

### Option B: Your Own Server (VPS/Dedicated)

**Best for:** Full control, existing server infrastructure

#### Requirements:
- Ubuntu/Debian server
- Node.js 18+ installed
- At least 1GB RAM

#### Step-by-Step:

1. **Upload Files to Server**
   ```bash
   # Using SCP (from your computer):
   scp -r maharaja-marble-app.zip user@your-server-ip:/var/www/
   
   # Or use FileZilla/SFTP
   ```

2. **SSH into Server**
   ```bash
   ssh user@your-server-ip
   cd /var/www/maharaja-marble-app
   ```

3. **Install Dependencies**
   ```bash
   # Install Bun (if not installed)
   curl -fsSL https://bun.sh/install | bash
   
   # Install dependencies
   bun install
   
   # Setup database
   bun run db:push
   
   # Seed materials
   curl http://localhost:3000/api/seed
   ```

4. **Build & Start**
   ```bash
   # Build for production
   bun run build
   
   # Start with PM2 (keeps running)
   npm install -g pm2
   pm2 start "bun run start" --name maharaja-app
   pm2 save
   pm2 startup
   ```

5. **Setup Nginx (Reverse Proxy)**
   ```nginx
   # /etc/nginx/sites-available/maharaja-app
   server {
       listen 80;
       server_name app.maharajamarble.com;
       
       location / {
           proxy_pass http://localhost:3000;
           proxy_http_version 1.1;
           proxy_set_header Upgrade $http_upgrade;
           proxy_set_header Connection 'upgrade';
           proxy_set_header Host $host;
           proxy_cache_bypass $http_upgrade;
       }
   }
   ```
   ```bash
   sudo ln -s /etc/nginx/sites-available/maharaja-app /etc/nginx/sites-enabled/
   sudo nginx -t
   sudo systemctl restart nginx
   ```

---

### Option C: Shared Hosting (LIMITED)

**Warning:** Chatbot will NOT work on shared hosting without Node.js support.

If your hosting only supports PHP/HTML:
- Only the **questionnaire** will work
- Chatbot will show errors
- You need a VPS or Vercel for full functionality

---

## 📁 FILES TO UPLOAD

### Core Files (Required):
```
src/
├── app/
│   ├── page.tsx              # Main page
│   ├── layout.tsx            # Layout wrapper
│   ├── globals.css           # Global styles
│   └── api/
│       ├── chat/route.ts     # Chatbot API
│       ├── leads/route.ts    # Lead management
│       ├── materials/route.ts
│       └── seed/route.ts
├── components/
│   ├── questionnaire/        # Questionnaire steps
│   ├── chat/                 # Chat components
│   └── ui/                   # UI components
├── lib/
│   ├── ai-agent.ts           # Chatbot logic
│   ├── products.ts           # Product data
│   ├── leadScoring.ts        # Lead scoring
│   └── db.ts                 # Database
└── types/
    └── index.ts

prisma/
└── schema.prisma             # Database schema

public/
└── logo.svg                  # Logo

package.json                   # Dependencies
next.config.ts                 # Next.js config
tailwind.config.ts            # Tailwind config
tsconfig.json                 # TypeScript config
.env                          # Environment variables
```

---

## 🔧 ENVIRONMENT VARIABLES

Create a `.env` file with:
```env
DATABASE_URL="file:./db/custom.db"
```

---

## 📱 TESTING AFTER DEPLOYMENT

1. **Visit your URL**
2. **Test Questionnaire:**
   - Click "Material Selector"
   - Go through all steps
   - Submit and verify recommendations appear

3. **Test Chatbot:**
   - Click "Talk to Expert"
   - Ask: "What's the price of quartz?"
   - Verify response mentions ₹400-900/sqft

4. **Test Contact:**
   - Call +91 86992 31213 appears correctly

---

## ⚠️ COMMON ISSUES

| Problem | Solution |
|---------|----------|
| Chatbot not responding | Server needs Node.js support |
| Database error | Run `bun run db:push` |
| 404 errors | Ensure all files uploaded |
| Blank page | Check browser console for errors |

---

## 📞 NEED HELP?

If you encounter issues:
1. Check server logs
2. Verify all files uploaded
3. Ensure Node.js 18+ installed
4. Check environment variables

---

## FILE DOWNLOAD

I will prepare a zip file for you to download...
