# 🌹 Saloni Website — Deployment Guide

A romantic, pink-themed personalized experience built with Next.js 14, Tailwind CSS, and Resend for email.

---

## 📁 Project Structure

```
saloni-website/
├── app/
│   ├── page.tsx              ← Full experience (landing → questions → result → secret)
│   ├── layout.tsx            ← Root layout + metadata
│   ├── globals.css           ← All romantic styles
│   └── api/submit/route.ts   ← Email API (sends summary to Nikesh)
├── lib/
│   └── questions.ts          ← All 10 questions + scoring engine + email template
├── public/
│   └── music/
│       └── romantic.mp3      ← Add your own romantic music file here
├── .env.example              ← Copy to .env.local and fill in
├── tailwind.config.js
├── next.config.js
└── package.json
```

---

## 🚀 Step-by-Step Deployment

### Step 1 — Install dependencies locally (optional, for testing)

```bash
cd saloni-website
npm install
npm run dev
```

Open http://localhost:3000 to preview.

---

### Step 2 — Get a free Resend API key

1. Go to https://resend.com and sign up (free)
2. Go to **API Keys** → **Create API Key**
3. Copy the key (starts with `re_...`)

> **Note:** On the free Resend plan, you can only send to your own verified email unless you add a custom domain. For testing, use `nikeshmandal.07@gmail.com` as both FROM and TO — but you must verify it in Resend first.
> 
> Easiest option: use `from: onboarding@resend.dev` (Resend's default sender) and `to: nikeshmandal.07@gmail.com`. This works immediately on the free plan.

---

### Step 3 — Add background music (optional)

1. Find a soft romantic instrumental MP3 (royalty-free sources: pixabay.com/music, freemusicarchive.org)
2. Name it `romantic.mp3`
3. Place it in `public/music/romantic.mp3`

---

### Step 4 — Deploy to Vercel

#### Option A: GitHub (recommended)

1. Push this folder to a new GitHub repo:
   ```bash
   git init
   git add .
   git commit -m "Initial commit 🌹"
   git remote add origin https://github.com/YOUR_USERNAME/saloni-website.git
   git push -u origin main
   ```

2. Go to https://vercel.com → **New Project** → Import your GitHub repo

3. Vercel auto-detects Next.js — click **Deploy**

#### Option B: Vercel CLI

```bash
npm install -g vercel
vercel login
vercel --prod
```

---

### Step 5 — Add Environment Variables in Vercel

After deploying, go to your Vercel project:

**Project → Settings → Environment Variables**

Add these three:

| Variable | Value |
|---|---|
| `RESEND_API_KEY` | `re_xxxxxxxxxxxxxxxx` (your Resend key) |
| `NOTIFY_EMAIL` | `nikeshmandal.07@gmail.com` |
| `FROM_EMAIL` | `onboarding@resend.dev` |

Click **Save** then **Redeploy** (Deployments → Redeploy).

---

### Step 6 — Get your live link

Vercel gives you a URL like:
```
https://saloni-website-xxx.vercel.app
```

You can also add a custom domain (e.g., `forsaloni.in`) in Vercel → Settings → Domains.

**Send this link to Saloni** 💌

---

## 📧 How the Email Works

When Saloni completes all 10 questions and taps "See the magic ✨":

1. Her answers are sent to `/api/submit`
2. A weighted score is calculated (1–5 per question)
3. A beautiful HTML email is generated with:
   - Her emotional tier (1–4)
   - Average score
   - All her answers with context
   - A personal interpretation message
4. The email lands in `nikeshmandal.07@gmail.com` 📩

> If the email fails (network issue etc.), the website still works perfectly — she sees her result, you just don't get the email.

---

## 🔒 Security Features

- Rate limiting: max 1 submission per IP per 20 minutes
- Input validation: scores must be 1–5, text max 50 chars
- No sensitive data stored anywhere — responses are email-only
- Environment variables never exposed to the client
- API key is server-side only

---

## 🎨 Customization

### Change colors
Edit CSS variables in `app/globals.css` (`:root` block)

### Edit questions
Edit `lib/questions.ts` — the `QUESTIONS` array

### Edit scoring tiers
Edit the `calculateScore` function in `lib/questions.ts`

### Edit Nikesh's letter
Find the `screen === 'secret'` section in `app/page.tsx`

### Edit the email template
Find `buildEmailSummary` in `lib/questions.ts`

---

## 💡 Tips

- Test the full flow at `localhost:3000` before sending to Saloni
- On Vercel free tier, the API cold-starts in ~1s — this is normal
- The music toggle requires a real MP3 in `/public/music/romantic.mp3`
- The website is fully mobile responsive

---

*Made with 💕 by Nikesh, just for Saloni 🌹*
