# Technew Dynamics — Corporate 3D Portfolio Website

A futuristic, production-quality 3D corporate portfolio website for **Technew Dynamics** (*INNOVATION • ENGINEERING • TECHNOLOGY*), built with React, TypeScript, Vite, Tailwind CSS, Three.js (`@react-three/fiber` & `@react-three/drei`), GSAP, and Framer Motion.

## Quick Start

```bash
# Install dependencies
npm install

# Start development server
npm run dev

# Build for production (runs TypeScript check + Vite bundle)
npm run build

# Preview production build locally
npm run preview
```

## Project Structure

```text
src/
  components/
    3d/           # Three.js / React Three Fiber 3D hero ecosystem + WebGL fallback
    animations/   # Preloader, scroll reveal, and 3D perspective tilt cards
    common/       # CompanyLogo, MemberAvatar, ProjectCover, SocialIcons
    navigation/   # Sticky glassmorphic navbar + responsive mobile menu
    projects/     # Project detail modal
    sections/     # Hero, About, Teams, Directory, Projects, Hackathons, Research, Roadmap, Contact/Footer
    teams/        # MemberCard and MemberProfileModal
  data/
    company.ts    # Brand copy, tagline, capability areas, contact & social links
    team.ts       # Central member profiles (TEAM_MEMBERS) & divisions (TEAM_DIVISIONS)
    projects.ts   # Innovation Lab projects (PROJECTS)
    hackathons.ts # Upcoming, participated, and achievement hackathon records
    research.ts   # Future technology & research directions
    roadmap.ts    # Company roadmap phases
  hooks/          # useActiveSection, useReducedMotion, useWebGLSupport
  lib/            # Shared accent theme helpers
  pages/          # HomePage assembly
  types/          # TypeScript interfaces
public/
  assets/
    branding/     # Company logo
    team/         # Team member portraits
    projects/     # Project cover images
    backgrounds/  # Optional background assets
```

## Asset & Image Upload Locations

All image components automatically display initials-based or architectural placeholders until real assets are uploaded.

- **Company Logo**: `public/assets/branding/technew-dynamics-logo.jpg`
- **Team Member Portraits**:
  - `public/assets/team/rishi-vignesh.jpg`
  - `public/assets/team/suhel-khan.jpg`
  - `public/assets/team/sanjay.jpg`
  - `public/assets/team/ramu.jpg`
  - `public/assets/team/suman-k.jpg`
  - `public/assets/team/ganesh-kumar-s.jpg`
  - `public/assets/team/kishore-n.jpg`
  - `public/assets/team/sarathi-s.jpg`
  - `public/assets/team/logeshwaran.jpg`
  - `public/assets/team/vairamuthu.jpg`
- **Project Cover Images**:
  - `public/assets/projects/neonatal-jaundice/cover.webp`
  - `public/assets/projects/ai-tutor-x/cover.webp`
  - `public/assets/projects/foody/cover.webp`

## Updating Content

- **Member roles, bios, skills, and LinkedIn URLs**: Edit `TEAM_MEMBERS` in `src/data/team.ts`. Members who appear in multiple teams (e.g., Suman K, Ganesh Kumar S, Kishore N) share a single central profile record.
- **Adding new teams**: Add a new entry to `TEAM_DIVISIONS` in `src/data/team.ts` and reference member IDs from `TEAM_MEMBERS`.
- **Adding or updating projects**: Edit `PROJECTS` in `src/data/projects.ts`. Set `lifecycleGroup` to `'currently-working'`, `'completed'`, or `'research-future'`.
- **Hackathons**: Edit `src/data/hackathons.ts` (`UPCOMING_HACKATHONS`, `PARTICIPATED_HACKATHONS`, `HACKATHON_ACHIEVEMENTS`). Only set `verifiedDeadlineIso` when an exact year and deadline timestamp are confirmed.
- **Contact & social links**: Edit `COMPANY_CONFIG.contact` in `src/data/company.ts`. Links appear automatically once populated.
