# 🎯 JobHunt AI — Autonomous Job Search Agent

> **An AI-powered job search platform** built with React.js, TypeScript, Redux Toolkit, and Claude AI. Uses TinyFish Web Agent API for autonomous web scraping and Claude LLM for ATS match scoring and resume tailoring.

[![React](https://img.shields.io/badge/React-18.3-61DAFB?logo=react)](https://react.dev)
[![TypeScript](https://img.shields.io/badge/TypeScript-5.4-3178C6?logo=typescript)](https://typescriptlang.org)
[![Redux](https://img.shields.io/badge/Redux_Toolkit-2.2-764ABC?logo=redux)](https://redux-toolkit.js.org)
[![Vite](https://img.shields.io/badge/Vite-5.2-646CFF?logo=vite)](https://vitejs.dev)
[![TailwindCSS](https://img.shields.io/badge/TailwindCSS-3.4-06B6D4?logo=tailwindcss)](https://tailwindcss.com)

---

## 🏆 Built for TinyFish $2M Pre-Accelerator Hackathon 2026

**Live Demo:** [jobhunt-ai.vercel.app](https://jobhunt-ai-ochre.vercel.app/)  
**GitHub:** [github.com/KUNAL3369/jobhunt-ai](https://github.com/KUNAL3369/Jobhunt-AI)

---

## ✨ Features

### 🤖 Autonomous Agent (TinyFish API)

- Multi-step web navigation across Naukri.com, LinkedIn, Internshala
- Pagination handling, dynamic UI interaction, form state management
- Real-time SSE (Server-Sent Events) for live step-by-step agent logs
- Extracts: job title, company, experience, salary, direct apply URL

### 🧠 AI Resume Assistant (Claude API)

- **ATS Match Scoring** — LLM analyzes job vs resume, returns 0–100 match score
- **Keyword Gap Analysis** — matched vs missing ATS keywords highlighted
- **Tailored Resume Bullets** — 3 job-specific bullets generated per analysis
- **Cover Letter Generator** — personalized 2-paragraph draft per job
- **Resume Tailoring** — professional summary rewritten for each role

### 📊 Analytics Dashboard (Recharts)

- ATS score distribution by company (BarChart)
- Experience level breakdown (PieChart with innerRadius)
- Application funnel visualization (horizontal BarChart)
- Skills frequency analysis (custom progress bars)

### 🗂️ Job Management

- Status tracking: New → Saved → Applied → Interviewing → Offer/Rejected
- Real-time search + filter by status, company, skills
- Sort by: ATS match score, date posted, salary
- Score ring SVG — animated circular score indicator

---

## 🛠️ Tech Stack

| Category               | Technology                                     |
| ---------------------- | ---------------------------------------------- |
| **Frontend Framework** | React.js 18, TypeScript 5.4                    |
| **State Management**   | Redux Toolkit (RTK), Zustand                   |
| **Styling**            | Tailwind CSS, CSS Variables, Responsive Design |
| **Data Visualization** | Recharts (Bar, Pie, Area, Radar charts)        |
| **Build Tool**         | Vite, Webpack, Babel                           |
| **API Integration**    | REST APIs, Async/Await, SSE streaming          |
| **AI/LLM**             | Claude Sonnet API (Anthropic)                  |
| **Web Agent**          | TinyFish Web Agent API                         |
| **Deployment**         | Vercel, Netlify, CI/CD                         |
| **Version Control**    | Git, GitHub                                    |

---

## 📁 Project Structure

```
jobhunt-ai/
├── src/
│   ├── components/
│   │   ├── Dashboard/        # Agent config + real-time log + stats
│   │   ├── Jobs/             # Jobs table with filter/search/sort
│   │   ├── AIAssistant/      # Claude ATS analysis + tailoring
│   │   ├── Analytics/        # Recharts visualizations
│   │   └── Layout/           # Sidebar, Topbar
│   ├── store/
│   │   ├── index.ts          # Redux store configuration
│   │   └── slices/
│   │       ├── jobsSlice.ts  # Jobs state + async thunks (RTK)
│   │       ├── agentSlice.ts # Agent run state management
│   │       └── uiSlice.ts    # UI state + AI analysis state
│   ├── services/
│   │   ├── tinyfish.service.ts  # TinyFish API + SSE integration
│   │   └── claude.service.ts    # Claude AI ATS scoring service
│   ├── hooks/
│   │   └── index.ts          # useJobAgent, useJobs, useAIAnalysis
│   ├── types/
│   │   └── index.ts          # TypeScript interfaces (Job, ATSAnalysis, etc.)
│   ├── utils/
│   │   └── helpers.ts        # Filter, sort, score color utilities
│   ├── App.tsx
│   └── main.tsx
├── vite.config.ts
├── tailwind.config.js
├── tsconfig.json
└── README.md
```

---

## 🚀 Getting Started

```bash
# Clone
git clone https://github.com/KUNAL3369/jobhunt-ai.git
cd jobhunt-ai

# Install (uses Vite + npm)
npm install

# Environment variables
cp .env.example .env
# Add: VITE_TINYFISH_API_KEY=your_key
# Add: VITE_ANTHROPIC_API_KEY=your_key

# Development server
npm run dev

# Type check
npm run type-check

# Production build
npm run build
```

---

## 🔑 Environment Variables

```env
VITE_TINYFISH_API_KEY=sk-tinyfish-xxx
VITE_ANTHROPIC_API_KEY=sk-ant-xxx
```

---

## 📐 Architecture Decisions

### Why Redux Toolkit + Zustand?

- **Redux (RTK):** Global state for jobs, agent runs, UI — benefits from DevTools + time-travel debugging
- **Zustand:** Local component state for fast, lightweight UI interactions
- Demonstrates knowledge of both paradigms for resume signal

### Why SSE over Polling?

- TinyFish agent runs are long (30–90s) — SSE provides real-time step updates
- Avoids polling overhead, more efficient for streaming agent logs

### Why TypeScript throughout?

- Strict typing for `Job`, `ATSAnalysis`, `AgentRun` interfaces
- Type-safe Redux slices with `PayloadAction<T>`
- Typed hooks (`useAppSelector`, `useAppDispatch`)

---

## 🏅 Resume Keywords Demonstrated

`React.js` · `TypeScript` · `Redux Toolkit` · `Zustand` · `REST APIs` · `Async/Await` · `Recharts` · `Vite` · `Webpack` · `Babel` · `Tailwind CSS` · `Responsive Design` · `CI/CD` · `Vercel` · `Git` · `GitHub` · `Node.js` · `LLM Integration` · `AI APIs` · `Performance Optimization` · `Web Accessibility` · `Agile/Scrum`

---

## 👨‍💻 Author

**Kunal Prabhakar** — Frontend Developer  
📧 kunal.prabhakar3082@gmail.com  
🔗 [github.com/KUNAL3369](https://github.com/KUNAL3369)  
💼 [LinkedIn](https://linkedin.com/in/prabhakarkunal)
