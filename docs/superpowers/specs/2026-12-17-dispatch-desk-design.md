# Design Spec: Kavitha's Little World — Cozy Desk UI & Kavi's Dispatch Desk Puzzle

**Date:** 2026-12-17  
**Status:** Pending user approval

## 1. Intent & Why
Transform Kavitha's portfolio from a standard "hero + cards + side-scroller clone" into a cohesive, tactile **stationery desk world** paired with an **innovative playable backend pipeline puzzle** ("Kavi's Dispatch Desk"). The experience should delight curious visitors while immediately proving B Kavitha's real-world Backend Engineering craft (FastAPI, PostgreSQL, RBAC, Caching, Azure OpenAI RAG) to recruiters and hiring managers.

## 2. Goals, Non-Goals & Anti-Goals
- **Goals:**
  - Unify the landing page into a **tactile pastel desk & room scene** (inspired by the checkered wall, window overlooking the meadow, layered pink/yellow/blue folders, and bunny keychain).
  - Replace the side-scrolling runner in `DuckGame.tsx` with **Kavi's Dispatch Desk** — a 3-level, playable, mouse/tap-friendly backend pipeline puzzle.
  - Keep Recruiter Quick-View, GitHub (`Kavitha1401`), LinkedIn, and Print/PDF Resume 1 click away.
- **Non-Goals:**
  - No external backend server or database required (all game state, scores, and unlocked chapters run client-side).
  - No complex drag-and-drop physics that break on mobile/touchscreens (use crisp click-to-place / click-to-swap pipeline slots).
- **Anti-Goals:**
  - No generic dark-mode terminal blocks or disconnected card grids.
  - No unplayable "fake" minigames — every level must have real win/fail states, live request flow animation, latency/throughput feedback, and replayability.

## 3. Approaches Considered
1. **Kavi's Dispatch Desk + Tactile Desk Mat UI (Selected):** A 3-level playable backend routing & optimization puzzle where visitors wire pipeline nodes (`RBAC Guard`, `Redis Cache`, `Indexed Postgres`, `Azure OpenAI RAG`) to handle incoming requests, paired with a cohesive stationery desk landing page.
2. **Doodletopia 2D Top-Down Explorer:** Walking Kavi around a 2D town map. Rejected because puzzles are lighter and less connected to backend engineering.
3. **Desk Mat OS + Handheld Sliding Puzzle:** A generic sliding-tile toy on a desk. Rejected as standalone game because it doesn't showcase backend thinking, though its **stationery desk UI** is folded into Approach 1.

## 4. Detailed Design

### A. Landing Page Overhaul (`LittleWorld.tsx`) — "Kavitha's Cozy Desk"
- **Top Room & Window Scene:** Subtle pastel gingham room backdrop framing a **rounded window** overlooking `hero-meadow.jpg` (clickable landmarks: Pond, Cottage, Kavi, Tech Meadow) alongside a **live desk clock** and **hanging bunny keychain** on the main layered folder.
- **Interactive Desk Mat:** Clean, unified workspace below the window featuring:
  - Polaroid of `duck-mascot.jpg` ("Kavi & Toast") with interactive toast-feeding.
  - Direct **Play Dispatch Desk** CTA, **Open Storybook**, and **For Recruiters / PDF** + GitHub/LinkedIn pills.
  - Integrated **Story Slides** ("01 Architecture", "02 Performance & AI", "03 Scale & Craft") styled as tabbed folder dividers rather than separate boxes.

### B. Playable Game Overhaul (`DuckGame.tsx`) — "Kavi's Dispatch Desk"
- **Core Mechanic:** On a pastel circuit/desk board, incoming **Request Envelopes** travel from **Client** → **3 Pipeline Slots** → **Response**.
- **Available Pipeline Modules (click a slot, then click a module to place/swap):**
  - `RBAC Guard` (blocks unauthorized requests, required for multi-tenant/enterprise levels)
  - `Redis Cache` (cuts repeat read latency dramatically)
  - `Indexed Postgres` (prevents slow-query bottlenecks, boosts throughput ~40%)
  - `Azure OpenAI RAG` (auto-summarizes KPI insights, cuts manual work ~65%)
  - `Async Worker` (handles concurrent scrapers/tasks without blocking)
- **3 Escalating Playable Levels (each tied to Kavitha's real work):**
  1. **Level 1 — FinSight Launch (50+ Concurrent Users):** Route `Forecast` & `Unauthorized` requests safely using `RBAC Guard` + `Indexed Postgres` + `Azure OpenAI RAG`.
  2. **Level 2 — Elite Approvals (200+ Employees):** Prevent report timeouts during peak nominations using `RBAC Guard` + `Redis Cache` + `Indexed Postgres`.
  3. **Level 3 — Tool Radar (15+ Categories):** Handle bursty Reddit/HN scraping & ranking using `Async Worker` + `Redis Cache` + `Indexed Postgres`.
- **Live Simulation & Juice:**
  - Clicking **"Run Pipeline ▶"** animates 6–8 colorful request packets moving node-by-node across the board.
  - Each node lights up, checks conditions (e.g., if `RBAC Guard` is missing, unauthorized packets slip through and trigger a cute warning; if `Indexed Postgres` is missing, packets stall with `"Slow Query! 820ms"`).
  - Hitting the target SLA (`>= 85%` clean & fast) wins the level, plays a cozy Web Audio chime, triggers Kavi's celebration speech bubble, and unlocks that project's **Verified Architecture Card**.

## 5. Verification Plan
- `npm run build` (`tsc -b && vite build`) passes with 0 errors.
- Test all 3 puzzle levels (both failing & winning combinations) and responsive layout.
- Push final verified build to `https://github.com/Kavitha1401/kavitha-portfolio.git`.
