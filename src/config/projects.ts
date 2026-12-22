import { Project } from "@/types";

/**
 * ===========================================
 * PERSONAL PROJECTS CONFIGURATION
 * ===========================================
 *
 * To add a new project, copy this template and fill in your details:
 *
 * {
 *   id: 'unique-project-id',           // URL-friendly unique identifier
 *   title: 'Project Name',             // Display name
 *   description: 'Brief description',  // 1-2 sentences about the project
 *   technologies: ['Tech1', 'Tech2'],  // List of technologies used
 *   githubUrl: 'https://github.com/...', // Optional: GitHub repo URL
 *   githubPrivate: true,               // Optional: labels the GitHub link as private
 *   liveUrl: 'https://...',            // Optional: Live demo URL
 *   image: '/images/projects/...',     // Optional: Screenshot path
 *   featured: true,                    // true = shows prominently
 * }
 *
 * Add new projects at the TOP of the array to show newest first.
 * ===========================================
 */

export const projects: Project[] = [
  // ===== ADD YOUR NEW PROJECTS HERE =====

  {
    id: "invoices",
    title: "Invoices",
    description:
      "A fast invoice maker for a small truck-parts business that remembers every customer, address and part number, so the next invoice fills itself in as you type and prints exactly like the shop's paper invoice.",
    longDescription:
      "React + TypeScript app on Firebase with Google and email sign-in. Every saved invoice updates a per-user autofill list of customers, bill-to and ship-to addresses and part numbers; typing shows an accessible keyboard-driven dropdown that fills the name, addresses, item and description, while prices are always typed by hand with the last price shown only as a hint. Invoices save in a single Firestore transaction that blocks duplicate invoice numbers, renumbers safely and keeps the next number in step; all money math runs in integer cents. A print view reproduces the business's existing invoice layout for Save as PDF, and the list supports search, reprint and duplicate. Security rules keep each account's data private. Covered by 216 Vitest unit tests and 27 Firestore rules tests on the emulator.",
    technologies: [
      "TypeScript",
      "React",
      "Vite",
      "Firebase Auth",
      "Cloud Firestore",
      "Vitest",
    ],
    backend: ["Cloud Firestore", "Firebase Auth", "Firestore security rules"],
    hosting: ["Firebase Hosting"],
    liveUrl: "https://invoices-nb-26.web.app",
    category: "web",
    featured: true,
  },

  {
    id: "net-gallon",
    title: "Net Gallon",
    description:
      "A fuel trip planner for small trucking fleets. Enter two cities to see the route, where to buy diesel, why those stops, and an estimate of what the plan saves.",
    longDescription:
      "Compares truck stops by what a gallon really costs: pump price, less the fuel card discount, less the state tax the truck gets credit for. The planner runs in the browser, so changing the truck, tank or card updates every number instantly, and round trips compare different roads home, including tolls and state tax owed. Cloudflare Pages Functions fetch routes and diesel prices from HERE and reuse each stretch of road for 24 hours in D1 (SQLite). A spend limit in the database is checked before every paid price lookup, and once it is reached the site keeps working from saved prices and regional averages. Covered by 180+ unit and server tests, plus Playwright end-to-end tests with axe accessibility checks.",
    technologies: [
      "TypeScript",
      "React",
      "Vite",
      "Cloudflare Pages",
      "Cloudflare D1",
      "SQLite",
      "HERE API",
      "Vitest",
      "Playwright",
    ],
    backend: ["Cloudflare Pages Functions", "Cloudflare D1"],
    hosting: ["Cloudflare Pages"],
    githubUrl: "https://github.com/amaninderpreetsingh/netgallon",
    githubPrivate: true,
    liveUrl: "https://netgallon.pages.dev",
    category: "web",
    featured: true,
  },

  {
    id: "family-care-check",
    title: "Family Care Check",
    description:
      "A plain-English guide to California nursing homes and assisted living, built from public inspection records, fines and complaints, so families can compare homes, plan care and act when something goes wrong.",
    longDescription:
      "Python data pipeline that runs nightly on a schedule and gathers records from Medicare (CMS), the California Department of Public Health, the Department of Social Services and HCAI: inspection reports, citations, fines, complaints, staffing and costs. It reads state report PDFs, matches licenses across agencies, geocodes addresses and builds 26,000+ facility pages plus town and city pages for every California place. A draft quality score explains each home's record, and visitors can search by town or ZIP, compare homes side by side, build a care plan from a few questions, and match a hospital discharge list. The Astro + React site runs on Cloudflare Workers with D1 (SQLite), R2 and a Durable Object rate limiter, and publishes changes under a daily write budget. Covered by 200+ Python tests, Vitest unit tests and Playwright end-to-end tests with axe accessibility checks.",
    technologies: [
      "TypeScript",
      "Astro",
      "React",
      "Python",
      "SQLite",
      "Cloudflare Workers",
      "Cloudflare D1",
      "MapLibre",
      "Vitest",
      "Playwright",
    ],
    backend: ["Python ETL pipeline", "Cloudflare D1 + R2", "Durable Objects"],
    hosting: ["Cloudflare Workers"],
    githubUrl: "https://github.com/amaninderpreetsingh/family-care-check",
    liveUrl: "https://www.familycarecheck.workers.dev",
    category: "web",
    featured: true,
  },

  {
    id: "gta6-tips",
    title: "GTA 6 Tips",
    description:
      "A self-updating GTA 6 tips site that gathers tips from Reddit, news sites, YouTube and Instagram, rewrites them with Claude into short step-by-step guides, and credits every source.",
    longDescription:
      "Python pipeline that collects posts, comments, articles, YouTube videos and Instagram reels about GTA 6, filters and triages candidates with Claude, and transcribes videos locally with whisper.cpp (yt-dlp + ffmpeg, with an audio fallback when captions are rate-limited). Claude turns the raw text into short original tips with step-by-step guides, deduplicates and merges them with existing tips, enriches thin tips from their source pages, and redacts story spoilers into a separate page. Every tip links back to its sources and credits the original creator, with an opt-out list and a one-command takedown flow. The React + TypeScript site is rebuilt and published to GitHub Pages after each run. Covered by 570+ Python unit tests plus Vitest and Playwright end-to-end tests.",
    technologies: [
      "Python",
      "Claude API",
      "whisper.cpp",
      "yt-dlp",
      "FFmpeg",
      "React",
      "TypeScript",
      "Vite",
      "Tailwind CSS",
      "Playwright",
    ],
    backend: ["Python data pipeline", "Claude API", "Local whisper.cpp transcription"],
    hosting: ["GitHub Pages"],
    githubUrl: "https://github.com/amaninderpreetsingh/gta6-tips-pipeline",
    liveUrl: "https://amaninderpreetsingh.github.io/gta6-tips/",
    category: "ml-ai",
    featured: true,
  },
  {
    id: "the-nagging-partner",
    title: "The Nagging Partner",
    description:
      "An app that lets you assign tasks to people and nag them with AI-persona-driven push notifications that get meaner as deadlines approach.",
    longDescription:
      "Built a high-converting waitlist landing page to validate demand for an app that lets users assign tasks to their partner, roommate, coworker, or kids — and nag them via AI personas (Old Grandma, Drunk Irish Guy, Military Sergeant). Features a referral system with share-to-move-up mechanics, Resend confirmation emails, scroll-triggered animations, and conversion tracking. Dark theme with neo-brutalist design influences.",
    technologies: [
      "Next.js",
      "TypeScript",
      "Tailwind CSS",
      "Supabase",
      "Resend",
      "Framer Motion",
      "Vercel",
    ],
    backend: ["Supabase", "Next.js API Routes", "Upstash Redis"],
    hosting: ["Vercel"],
    githubUrl: "https://github.com/amaninderpreetsingh/Nagging-Partner",
    liveUrl: "https://thenaggingpartner.com",
    category: "web",
    featured: true,
  },
  {
    id: "divit",
    title: "Divit",
    description:
      "A smart bill-splitting app that uses AI to analyze receipts and fairly distribute costs among friends.",
    longDescription:
      "Developed a smart bill-splitting app that uses AI to analyze receipts and fairly distribute costs among friends. Integrated Gemini AI for automatic receipt analysis and item extraction. Optimized for mobile with Capacitor for iOS and Android deployment.",
    technologies: [
      "React",
      "TypeScript",
      "Vite",
      "Capacitor",
      "TailwindCSS",
      "Firebase",
      "Gemini AI",
    ],
    backend: ["Firebase Cloud Functions"],
    hosting: ["Vercel", "iOS", "Android"],
    liveUrl: "https://bill-split-omega.vercel.app",
    category: "web",
    featured: true,
  },
  {
    id: "ai-personal-trainer",
    title: "AI Personal Trainer",
    description:
      "Hands-free Personal Trainer web application using Voice Interaction.",
    longDescription:
      'Built a "hands-free" Personal Trainer web application where users create workout routines and perform them live. Implemented Text-to-Speech to guide the user and Speech-to-Text to listen for logged weights and reps. Designed a modern UI with Tailwind CSS and Framer Motion for animations.',
    technologies: [
      "React",
      "Vite",
      "TypeScript",
      "Firebase",
      "Tailwind CSS",
      "Framer Motion",
      "Web Speech API",
    ],
    backend: ["Firebase Firestore"],
    hosting: ["Firebase Hosting"],
    liveUrl: "https://ai-gym-trainer-nine.vercel.app",
    category: "web",
    featured: true,
  },
    {
    id: "ai-resume-builder",
    title: "AI Resume Builder",
    description:
      "An intelligent resume builder that uses AI to create tailored, ATS-optimized resumes for specific job applications.",
    longDescription:
      "Architected a frontend-first resume builder using AI to guarantee one-page ATS-optimized resumes. Implemented hybrid AI + validation algorithm for content fitting and auto-trimming. Features PDF generation (pdfmake), Gemini AI integration, and Firebase Auth/Firestore.",
    technologies: [
      "React",
      "TypeScript",
      "Vite",
      "Firebase",
      "Gemini AI",
      "Tailwind CSS",
    ],
    backend: ["Firebase Functions"],
    hosting: ["Firebase Hosting"],
    liveUrl: "https://ai-resume-builder-e687a.web.app",
    category: "web",
    featured: true,
  },
    {
    id: "rent-vs-buy",
    title: "Rent vs Buy Calculator",
    description:
      "Interactive calculator to help users decide between renting and buying a home.",
    longDescription:
      "Built an interactive calculator to help users decide between renting and buying a home. Features dynamic input fields, real-time calculations, and responsive design.",
    technologies: ["React", "TypeScript", "Vite", "Tailwind CSS", "Shadcn/UI"],
    hosting: ["Firebase Hosting"],
    liveUrl: "https://rentvsbuy-d0ca5.firebaseapp.com",
    category: "web",
    featured: false,
  },
  {
    id: "guess-the-tune",
    title: "GuessTheTune",
    description:
      "Real-time multiplayer music trivia game leveraging the Spotify API.",
    longDescription:
      "Created a real-time multiplayer music trivia game leveraging the Spotify API. Implemented WebSocket communication for instant game state synchronization across clients. Features real-time multiplayer, Spotify integration, and room-based matchmaking.",
    technologies: [
      "React",
      "Node.js",
      "Socket.IO",
      "Spotify Web API",
      "Tailwind CSS",
      "Docker",
    ],
    backend: ["Node.js", "Express", "Socket.IO"],
    hosting: ["Google Cloud Run", "Cloudflare Pages", "iOS", "Android"],
    githubUrl: "https://github.com/amaninderpreetsingh/GuessTheTune",
    liveUrl: "https://guessthetune.pages.dev",
    category: "web",
    featured: true,
  },
  {
    id: "gambit",
    title: "Gambit",
    description:
      "Real-time multiplayer rock, paper, scissorscard battle game server.",
    longDescription:
      "Developed a real-time multiplayer card battle game server using Colyseus. Features Rock/Paper/Scissors combat system, JWT authentication, room management, and real-time state sync. Implemented complex game logic including health systems, card dealing, and turn-based mechanics.",
    technologies: ["Node.js", "TypeScript", "WebSocket", "JWT", "Unity"],
    backend: ["Colyseus", "Node.js"],
    hosting: ["Railway/Render Ready", "iOS", "Android"],
    category: "other",
    featured: false,
  },
  {
    id: "pokemon-iv-vision",
    title: "Pokemon IV Vision",
    description: "Computer vision application to analyze Pokemon IVs.",
    technologies: ["React", "TypeScript", "Vite", "Tailwind CSS"],
    category: "web",
    featured: false,
  },
  {
    id: "portfolio-website",
    title: "Personal Portfolio",
    description:
      "Modern portfolio website built with React, TypeScript, and Tailwind CSS. Features dark/light mode, scroll animations, and responsive design.",
    longDescription:
      "A fully responsive portfolio website showcasing my work and skills. Built with React 18, TypeScript, and Tailwind CSS v4. Features include animated floating particles background that reacts to mouse movement, smooth page transitions with Framer Motion, a modern Bento grid layout for the about section, and full dark/light mode support with system preference detection.",
    technologies: ["React", "TypeScript", "Tailwind CSS", "Framer Motion"],
    category: "web",
    githubUrl: "https://github.com/amaninderpreetsingh/personal-portfolio",
    liveUrl: "https://personal-portfolio-c1631.web.app",
    featured: true,
  },
  {
    id: "self-driving-car",
    title: "Self-Driving Car",
    description:
      "UC Davis Senior Design Project. Built an autonomous vehicle using a 2D camera and custom PCB.",
    longDescription:
      "Senior Design Project at UC Davis. Built an autonomous vehicle capable of following a white line track using computer vision. The system uses a custom-designed 2D camera setup and PCB for real-time image processing. Implemented blob detection algorithms combined with a proportional-integral (PI) controller to manage steering angle and motor speed, enabling smooth autonomous navigation.",
    technologies: [
      "Python",
      "Computer Vision",
      "PCB Design",
      "Embedded Systems",
    ],
    category: "embedded",
    featured: true,
  },
  {
    id: "discover-ai",
    title: "Discover.ai",
    description:
      "Hackathon project - ML platform for predicting molecule binding likelihood to biological targets.",
    longDescription:
      "Hackathon project that won recognition for innovation. Built a web platform where scientists can upload chemical compound data and receive machine learning-powered predictions for the likelihood of molecules binding to their biological targets. The ML model was trained on existing pharmaceutical data and hosted through Flask on Google App Engine. Frontend built with Bootstrap for a clean, accessible interface.",
    technologies: ["Python", "Machine Learning", "Flask", "Google App Engine"],
    category: "ml-ai",
    featured: true,
  },

  // ===== OLDER PROJECTS BELOW =====
];
