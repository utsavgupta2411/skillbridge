# SkillBridge AI — Career Intelligence & Industry Skill Gap Platform

> **Problem Statement:** *“Challenges in aligning skill development programs with industry requirements and emerging job market demands.”*

**SkillBridge AI** is a modern, AI-powered career intelligence web prototype that empowers students to bridge the gap between academic learning and high-velocity industry hiring standards.

---

## 🎯 Core User Journey

The prototype strictly implements the required 5-page flow:

```
[1. Home] ➔ [2. Career Selection] ➔ [3. Dashboard] ➔ [4. Skill Gap] ➔ [5. Emerging Skills]
```

1. **Home (`/`)**:
   - Hero: *"Bridge the Gap Between Skills and Industry Demand"*
   - Interactive Pipeline Visual: **Student Skills → Industry Demand → Skill Gap → Future Skills**
   - The Skill Gap Problem breakdown: **Students**, **Industry**, **Training Programs**
   - 4-Step workflow with direct CTA: *"Start Your Skill Analysis"*

2. **Career Selection**:
   - 6 Core Career Paths: **Data Scientist**, **Data Analyst**, **AI/ML Engineer**, **Software Developer**, **Cybersecurity Analyst**, **Cloud Engineer**
   - Interactive Skill Assessment: Rate current capabilities as *Beginner*, *Intermediate*, or *Advanced*
   - Real-time persistence via React Context and `localStorage`

3. **Dashboard**:
   - Top 4 Metric Cards: **Industry Skills**, **Your Skills**, **Skill Match %**, **Skill Gap Count**
   - **Skill Readiness Chart**: Horizontal Bar and Radar comparison of *Your Skill Level vs Industry Required Level*
   - Categorized status indicators: `✓ Strong`, `⚠ Needs Improvement`, `✕ Missing`
   - AI Diagnostic Insight & Emerging Skills preview

4. **Skill Gap**:
   - Large Visual Comparison: *Industry Target (100%)* vs *Demonstrated Level* vs *Residual Gap*
   - Granular Competency Matrix: Skill, Level, Industry Demand, Gap %, Priority
   - Segmented Priority Groups:
     - 🔴 **Critical**: Highly demanded but missing / low exposure
     - 🟠 **High Priority**: Foundational competencies needing applied project experience
     - 🟢 **Strong**: Meets or exceeds hiring benchmarks
   - **Recommended Focus**: Top 3 high-impact skills to develop with specific rationale

5. **Emerging Skills & Future Demand**:
   - 8 High-Velocity Tech Cards: Generative AI, AI Agents, Large Language Models, MLOps, Cloud Computing, Cybersecurity, Data Engineering, Automation
   - 5-Year Trajectory Line Chart (2024–2028) with explicit *"Prototype / Simulated Industry Trend Data"* notice
   - Emerging Skill Rankings (#1 to #5)
   - Career-specific watchlist (e.g. *Skills to watch for Data Scientist* vs *Cybersecurity Analyst*)

---

## 🛠️ Technology Stack

- **Framework**: [React](https://react.dev/) + [TypeScript](https://www.typescriptlang.org/)
- **Bundler & Dev Server**: [Vite](https://vitejs.dev/)
- **Styling & Theme**: [Tailwind CSS](https://tailwindcss.com/) with custom dark slate / glassmorphism theme
- **Visualizations**: [Recharts](https://recharts.org/) (responsive bar charts, radar charts, multi-line trend charts)
- **Icons**: [Lucide React](https://lucide.dev/)
- **State & Storage**: React Context API + LocalStorage caching

---

## 🚀 Running the Project Locally

### 1. Install Dependencies
```bash
npm install
```

### 2. Start Local Development Server
```bash
npm run dev
```
Open **[http://127.0.0.1:5173/](http://127.0.0.1:5173/)** in your browser.

### 3. Production Build
```bash
npm run build
```
Creates an optimized static bundle in the `dist/` directory.

---

## 📁 Project Architecture

```
SIH Prototype/
├── index.html                     # Entry HTML with Inter font & dark theme
├── package.json                   # Dependencies and scripts
├── tailwind.config.js             # Theme extensions, glow effects, brand colors
├── postcss.config.js              # PostCSS plugins
├── src/
│   ├── index.css                  # Tailwind styles, glassmorphism, glowing borders
│   ├── main.tsx                   # React root entry
│   ├── App.tsx                    # Main app controller with 5-stage flow routing
│   ├── types/
│   │   └── career.ts              # TypeScript definitions for careers, skills, metrics
│   ├── data/
│   │   └── mockData.ts            # Centralized dataset for 6 careers & emerging trends
│   ├── context/
│   │   └── CareerContext.tsx      # Global state, persistence, and dynamic calculations
│   ├── components/
│   │   ├── Navbar.tsx             # Sticky navbar with progress indicator & career badge
│   │   ├── Footer.tsx             # Prototype footer with problem statement citation
│   │   ├── HeroVisual.tsx         # Dashboard pipeline illustration
│   │   ├── SkillLevelSelector.tsx # Interactive rating control
│   │   ├── SkillReadinessChart.tsx# Recharts bar/radar readiness comparison
│   │   ├── FutureDemandChart.tsx  # 2024-2028 multi-line trend chart
│   │   └── PriorityBadge.tsx      # Badges for Critical / High Priority / Strong
│   └── pages/
│       ├── HomePage.tsx           # Page 1: Hero, Problem cards, 4-step workflow
│       ├── CareerSelectionPage.tsx# Page 2: 6 Career cards & skill questionnaire
│       ├── DashboardPage.tsx      # Page 3: 4 KPI summary cards & readiness analytics
│       ├── SkillGapPage.tsx       # Page 4: Visual gap bars, matrix, 3 priority groups
│       └── EmergingSkillsPage.tsx # Page 5: 8 emerging cards, 5-year trends, ranking
```

---

## 💡 Notes for Demonstrations
- Data shown in trend charts and future demand projections is clearly designated as **Prototype / Simulated Industry Trend Data** for demonstration and educational purposes.
- All metrics are calculated dynamically based on the student's self-assessed skill levels. Changing skill ratings on the **Career Selection** page immediately recalculates Match %, Gaps, Priority lists, and Top 3 recommendations in real time!
# skillbridge
