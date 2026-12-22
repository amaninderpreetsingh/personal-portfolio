<div align="center">

# Personal Portfolio

**Aman Inderpreetsingh**\
Software Engineer at Amazon | 6+ Years Experience | B.S. Computer Engineering, UC Davis

A modern, performant portfolio website built with React 18, TypeScript, and Tailwind CSS v4 -- featuring animated particle backgrounds, dark/light theming, scroll-driven animations, and a curated showcase of 10 software projects.

[Live Site](https://personal-portfolio-c1631.firebaseapp.com) | [LinkedIn](https://www.linkedin.com/in/~amansingh/) | [GitHub](https://github.com/amaninderpreetsingh)

---

</div>

## Table of Contents

<details>
<summary>Click to expand</summary>

- [About the Project](#about-the-project)
- [Live Demo](#live-demo)
- [Tech Stack](#tech-stack)
- [Features](#features)
- [Architecture](#architecture)
- [Getting Started](#getting-started)
  - [Prerequisites](#prerequisites)
  - [Installation](#installation)
  - [Development](#development)
  - [Production Build](#production-build)
- [Deployment](#deployment)
- [Showcased Projects](#showcased-projects)
- [License](#license)

</details>

## About the Project

This repository contains the source code for my personal portfolio website. It is designed to present my professional background, technical skills, and side projects in a format that is visually engaging and technically well-structured.

The site is a single-page application with two routes: a home page (hero, about, skills, contact) and a dedicated projects page with category filtering and an interactive hero section. It uses Framer Motion for scroll-triggered animations and page transitions, an OKLCH-based color system for perceptual consistency across light and dark themes, and a fluid animated background built with CSS blur blobs and parallax scrolling.

| Metric              | Value                                              |
|---------------------|----------------------------------------------------|
| Years of Experience | 6+                                                 |
| Projects Showcased  | 10                                                 |
| Skills Tracked      | 45 across 8 categories                             |
| Current Role        | Software Engineer at Amazon                        |
| Education           | B.S. Computer Engineering, UC Davis                |
| Previous Companies  | Flexport, Ridgeline, Sony Interactive Entertainment|

## Live Demo

**Production URL:** https://personal-portfolio-c1631.firebaseapp.com

The site is hosted on Firebase Hosting with automatic deployments on every push to `main` via GitHub Actions. Pull requests receive preview deployments for staging verification before merge.

## Tech Stack

| Layer              | Technology                    | Version  | Purpose                                            |
|--------------------|-------------------------------|----------|----------------------------------------------------|
| **Core Framework** | React                         | 18.3.1   | Component-based UI with hooks                      |
| **Language**       | TypeScript                    | ~5.6.2   | Static typing with strict mode enabled             |
| **Build Tool**     | Vite                          | 5.4.11   | Fast HMR, optimized production bundling            |
| **Styling**        | Tailwind CSS                  | 4.1.18   | Utility-first CSS with OKLCH color system          |
| **Animations**     | Framer Motion                 | 12.31.0  | Scroll-triggered reveals, page transitions         |
| **3D Graphics**    | Three.js / @react-three/fiber | 0.160.0  | WebGL background effects                           |
| **UI Primitives**  | Radix UI                      | 1.4.3    | Accessible, unstyled headless components           |
| **Component Lib**  | shadcn/ui (New York style)    | --       | Pre-built components with CVA variants             |
| **Icons**          | Lucide React                  | 0.563.0  | Consistent, tree-shakeable icon set                |
| **Routing**        | React Router DOM              | 7.13.0   | Client-side SPA routing with animated transitions  |
| **Utilities**      | clsx + tailwind-merge         | --       | Conditional class merging without conflicts        |
| **Hosting**        | Firebase Hosting              | --       | CDN-backed static hosting with SPA rewrites        |
| **CI/CD**          | GitHub Actions                | --       | Auto-deploy on merge, preview deploys on PR        |
| **Dev Tooling**    | ESLint + @vitejs/plugin-react | --       | Linting and fast refresh for development           |

## Features

| Feature                       | Description                                                                                          |
|-------------------------------|------------------------------------------------------------------------------------------------------|
| Dark / Light Theme            | System-preference detection with manual toggle; persisted in localStorage; OKLCH color tokens        |
| Fluid Animated Background     | Four CSS blur blobs with parallax scrolling via Framer Motion spring physics                         |
| Scroll-Triggered Animations   | Components reveal on scroll using IntersectionObserver with configurable direction and easing        |
| Page Transitions              | Route changes animated with Framer Motion AnimatePresence                                            |
| Project Showcase with Filters | Dedicated /projects route with category filtering (Web, ML/AI, Embedded) and interactive hero        |
| Skills with Proof-of-Work     | 45 skills across 8 categories; each skill links to relevant projects and professional context        |
| Responsive Design             | Mobile-first layout with breakpoints at sm, md, lg; collapsible mobile navigation menu              |
| Accessible UI Primitives      | Built on Radix UI for keyboard navigation, focus management, and screen reader support               |
| Type-Safe Configuration       | All site data (projects, skills, social links) defined as typed TypeScript objects                   |
| SPA Routing with Hash Scroll  | React Router with hash-based smooth scrolling to anchor sections on the home page                    |

## Architecture

```
                            +---------------------------+
                            |       index.html          |
                            |     (Vite entry point)    |
                            +------------+--------------+
                                         |
                                      main.tsx
                                    BrowserRouter
                                         |
                                      App.tsx
                            +------------+--------------+
                            |                           |
                      ThemeProvider              FluidBackground
                    (Context API)            (CSS blob parallax)
                            |
                  +---------+---------+
                  |                   |
               Header              Routes
            Navigation         +------+------+
            MobileMenu         |             |
            ThemeToggle     HomePage    ProjectsPage
                               |             |
                    +----------+---+    +----+----+
                    |  |   |   |   |    |         |
                  Hero About Skills  ProjectHero
                              |    Contact  ProjectGrid
                              |            ProjectFilters
                    +---------+-------+
                    | SkillCategories  |
                    | (8 categories,   |
                    |  43 skills with  |
                    |  proof-of-work)  |
                    +-----------------+

    Data Flow:
    src/config/  -->  TypeScript objects  -->  Components  -->  Rendered UI
    (site.ts, projects.ts, skills.ts, social-links.ts)

    Styling Pipeline:
    Tailwind CSS v4  -->  OKLCH CSS Variables  -->  :root / .dark selectors
    shadcn/ui (New York)  -->  CVA variants  -->  Composable components
```

## Getting Started

### Prerequisites

| Tool    | Version | Notes                             |
|---------|---------|-----------------------------------|
| Node.js | >= 18.x | Required for Vite 5 and modern ES |
| npm     | >= 9.x  | Included with Node.js 18+         |

### Installation

```bash
git clone https://github.com/amaninderpreetsingh/personal-portfolio.git
cd personal-portfolio
npm install
```

### Development

```bash
npm run dev
```

Opens the development server at `http://localhost:5173` with hot module replacement.

### Production Build

```bash
npm run build
```

Runs the TypeScript compiler (`tsc -b`) followed by `vite build`. Output is written to the `dist/` directory.

To preview the production build locally:

```bash
npm run preview
```

### Linting

```bash
npm run lint
```

## Deployment

The project uses Firebase Hosting with automated GitHub Actions workflows.

| Trigger                     | Workflow File                         | Action                                |
|-----------------------------|---------------------------------------|---------------------------------------|
| Push to `main`              | `firebase-hosting-merge.yml`          | Build and deploy to production        |
| Pull request opened/updated | `firebase-hosting-pull-request.yml`   | Build and deploy to preview channel   |

**Pipeline steps:**

1. Checkout repository via `actions/checkout@v4`
2. Install dependencies and run `npm run build` (TypeScript compilation + Vite production build)
3. Deploy the `dist/` directory to Firebase Hosting via `FirebaseExtended/action-hosting-deploy@v0`

The Firebase project ID is `personal-portfolio-c1631`. SPA routing is handled by a catch-all rewrite rule in `firebase.json` that directs all paths to `index.html`.

## Showcased Projects

The portfolio features 11 projects spanning web development, AI/ML, and embedded systems.

| Project               | Category | Tech Stack                                                 | Live Demo                                                              |
|-----------------------|----------|------------------------------------------------------------|------------------------------------------------------------------------|
| Invoices              | Web      | React, TypeScript, Vite, Firebase Auth, Firestore          | [View](https://invoices-nb-26.web.app)                                 |
| Divit                 | Web      | React, TypeScript, Capacitor, Firebase, Gemini AI          | [View](https://bill-split-omega.vercel.app)                            |
| AI Personal Trainer   | Web      | React, TypeScript, Firebase, Web Speech API, Framer Motion | [View](https://ai-gym-trainer-nine.vercel.app)                         |
| AI Resume Builder     | Web      | React, TypeScript, Firebase, Gemini AI, Tailwind CSS       | [View](https://ai-resume-builder-e687a.web.app)                       |
| GuessTheTune          | Web      | React, Node.js, Socket.IO, Spotify Web API, Docker         | --                                                                     |
| Rent vs Buy Calculator| Web      | React, TypeScript, Vite, Tailwind CSS, Shadcn/UI           | [View](https://rentvsbuy-d0ca5.firebaseapp.com)                       |
| Gambit                | Other    | Node.js, TypeScript, WebSocket, JWT, Unity                 | --                                                                     |
| Pokemon IV Vision     | Web      | React, TypeScript, Vite, Tailwind CSS                      | --                                                                     |
| Personal Portfolio    | Web      | React, TypeScript, Tailwind CSS, Framer Motion             | [View](https://personal-portfolio-c1631.firebaseapp.com)               |
| Self-Driving Car      | Embedded | Python, Computer Vision, PCB Design, Embedded Systems      | --                                                                     |
| Discover.ai           | ML/AI    | Python, Machine Learning, Flask, Google App Engine          | --                                                                     |


## License

This project is provided as-is for portfolio and educational purposes. All rights reserved.

---

<div align="center">

Built by Aman Inderpreetsingh

[singh.aman1@yahoo.com](mailto:singh.aman1@yahoo.com) | [LinkedIn](https://www.linkedin.com/in/~amansingh/) | [GitHub](https://github.com/amaninderpreetsingh)

</div>
