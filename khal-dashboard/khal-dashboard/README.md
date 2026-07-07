# KHAL Financial Dashboard

Personal asset tracker for Kyuho Andrew Lee — built from KHAL_Budget.xlsx (Feb 2021–present).

## Features
- Total asset progression chart (2021–present)
- Account breakdown: IRA, 401K, Real Estate, Robinhood, BOA, Annuity, Chase
- Current allocation with percentage breakdown
- Year-over-year growth bar chart
- Milestone tracker ($50K → $500K)
- Weekly entry form with **localStorage persistence** (entries survive page refreshes)

## Deploy to Vercel (Free — 5 minutes)

### Step 1: Push to GitHub
1. Create a new repo at [github.com/new](https://github.com/new) — name it `khal-dashboard`
2. In your terminal:
```bash
cd khal-dashboard
git init
git add .
git commit -m "init: KHAL financial dashboard"
git branch -M main
git remote add origin https://github.com/YOUR_USERNAME/khal-dashboard.git
git push -u origin main
```

### Step 2: Deploy on Vercel
1. Go to [vercel.com](https://vercel.com) and sign in with GitHub
2. Click **Add New → Project**
3. Import your `khal-dashboard` repo
4. Leave all settings as default (Vercel auto-detects Vite)
5. Click **Deploy**

Your dashboard will be live at `https://khal-dashboard.vercel.app` in ~60 seconds.

### Step 3: Use it
- Bookmark the URL
- Every Sunday, open the dashboard and enter current account balances in the form
- Data persists in your browser's localStorage — no database needed

## Local development
```bash
npm install
npm run dev
```

## Tech stack
- React 18 + Vite
- Recharts (charts)
- localStorage (weekly entry persistence)
- No backend, no database, fully static
