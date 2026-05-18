# 🏫 Pinnacle Educational Centre — Learn · Create · Play

> **Veritas et Virtus** · Est. 2009 · Amrahia, off Adenta–Dodowa Road, Ghana

A full-stack interactive learning platform built with **Next.js 14**, **Supabase**, and **Tailwind CSS** — inspired by Kahoot, built for Pinnacle.

---

## 🚀 FULL DEPLOYMENT GUIDE

### ─────────────────────────────────────────
### STEP 1 — Push to GitHub
### ─────────────────────────────────────────

```bash
# 1. Go to github.com → New Repository
#    Name: pinnacle-educational-centre
#    Set to: Private
#    Do NOT add README (we have one)

# 2. In your terminal, inside the project folder:
git init
git add .
git commit -m "🏫 Initial commit — Pinnacle Educational Centre Platform"
git branch -M main
git remote add origin https://github.com/YOUR_USERNAME/pinnacle-educational-centre.git
git push -u origin main
```

---

### ─────────────────────────────────────────
### STEP 2 — Set Up Supabase
### ─────────────────────────────────────────

1. Go to **https://supabase.com** → Sign Up / Log In
2. Click **"New Project"**
   - Name: `pinnacle-educational-centre`
   - Database Password: (save this securely!)
   - Region: **West US (N. California)** — closest to Ghana
3. Wait ~2 minutes for project to be ready

**Run the database schema:**
1. In Supabase Dashboard → click **SQL Editor** (left sidebar)
2. Click **"New Query"**
3. Open the file: `supabase/migrations/001_initial_schema.sql`
4. Copy ALL the content and paste into the SQL Editor
5. Click **"Run"** (green button)
6. You should see: *"Success. No rows returned"*

**Get your API keys:**
1. Go to **Settings → API** (left sidebar)
2. Copy these two values:
   - `Project URL` → this is your `NEXT_PUBLIC_SUPABASE_URL`
   - `anon public` key → this is your `NEXT_PUBLIC_SUPABASE_ANON_KEY`

---

### ─────────────────────────────────────────
### STEP 3 — Deploy to Vercel
### ─────────────────────────────────────────

1. Go to **https://vercel.com** → Sign Up with GitHub
2. Click **"New Project"**
3. Click **"Import"** next to `pinnacle-educational-centre`
4. Framework: **Next.js** (auto-detected)
5. Click **"Environment Variables"** and add:

```
NEXT_PUBLIC_SUPABASE_URL        = https://xxxxx.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY   = eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...
SUPABASE_SERVICE_ROLE_KEY       = eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...
NEXT_PUBLIC_APP_URL             = https://pinnacle-educational-centre.vercel.app
```

6. Click **"Deploy"**
7. Wait ~3 minutes → Your app is LIVE! 🎉

**Your live URL will be:**
`https://pinnacle-educational-centre.vercel.app`

---

### ─────────────────────────────────────────
### STEP 4 — Run Locally (Development)
### ─────────────────────────────────────────

```bash
# Clone the repo
git clone https://github.com/YOUR_USERNAME/pinnacle-educational-centre.git
cd pinnacle-educational-centre

# Install dependencies
npm install

# Set up environment variables
cp .env.local.example .env.local
# Open .env.local and fill in your Supabase URL and keys

# Run the development server
npm run dev

# Open your browser at:
# http://localhost:3000
```

---

## 📁 PROJECT STRUCTURE

```
pinnacle-educational-centre/
├── src/
│   ├── app/                    # All pages (Next.js App Router)
│   │   ├── page.tsx            # 🏠 Landing Page
│   │   ├── dashboard/          # 📊 Teacher Dashboard
│   │   ├── create/             # ✏️  Quiz Builder
│   │   ├── play/               # 🎮 Live Game (Join + Host)
│   │   ├── discover/           # 🔍 Quiz Library
│   │   ├── library/            # 📚 My Quizzes
│   │   ├── assign/             # 📤 Homework Assignments
│   │   ├── reports/            # 📈 Analytics
│   │   ├── attendance/         # 📋 Class Register
│   │   ├── lessons/            # 📖 Lesson Plans
│   │   ├── admin/              # ⚙️  School Admin Panel
│   │   ├── student/            # 🧑‍🎓 Student Dashboard
│   │   └── auth/login/         # 🔐 Login Page
│   ├── components/
│   │   └── layout/AppLayout.tsx  # Top navigation bar
│   ├── lib/
│   │   ├── supabase/           # Database client (browser + server)
│   │   ├── actions/            # Server actions (auth, quiz, game, attendance)
│   │   └── utils.ts            # Helper functions
│   └── types/database.ts       # TypeScript types
├── supabase/
│   └── migrations/
│       └── 001_initial_schema.sql  # Full database schema
├── .env.local.example          # Environment variable template
├── tailwind.config.ts          # Pinnacle brand colors
├── next.config.js
└── package.json
```

---

## 🎨 BRAND COLORS

| Color | Hex | Usage |
|-------|-----|-------|
| Royal Blue | `#1a3a8f` | Primary brand |
| Crimson Red | `#c0181e` | Accent / CTAs |
| Gold | `#f4b942` | Pinnacle crest |
| White | `#ffffff` | Backgrounds |

---

## 👥 USER ROLES

| Role | Access |
|------|--------|
| Super Admin | Full school management |
| School Admin | Teacher & student management |
| Teacher | Create quizzes, host games, attendance |
| Student | Join games, submit assignments, view progress |
| Parent | View child's attendance and performance |

---

## 🛠️ TECH STACK

- **Frontend:** Next.js 14, React 18, TypeScript
- **Styling:** Tailwind CSS (Pinnacle brand theme)
- **Database:** Supabase (PostgreSQL)
- **Auth:** Supabase Auth
- **Realtime:** Supabase Realtime (live leaderboards)
- **Hosting:** Vercel
- **Repo:** GitHub

---

## ✅ PAGES INCLUDED

- [x] 🏠 Landing Page (Hero, Features, CTA)
- [x] 🔐 Login Page (All roles)
- [x] 📊 Teacher Dashboard
- [x] ✏️ Quiz Builder (Create, Edit, Preview)
- [x] 🎮 Live Game (Join by PIN, Play, Leaderboard, Results)
- [x] 🔍 Discover Quiz Library
- [x] 📚 My Library
- [x] 📤 Assignments (Homework)
- [x] 📈 Reports & Analytics
- [x] 📋 Attendance Register + Calendar
- [x] 📖 Lesson Plans
- [x] ⚙️ Admin Panel
- [x] 🧑‍🎓 Student Dashboard (Badges, XP, Leaderboard)

---

## 📞 SUPPORT

**Pinnacle Educational Centre**
Amrahia, off Adenta–Dodowa Road, Ghana
*Veritas et Virtus — Est. 2009*
