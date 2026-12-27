# DineLoop OS

DineLoop OS is a restaurant operations and guest-retention platform. This repository contains the application and the landing-page redesign work in progress.

## Landing Page Redesign

The `redesign/full-site-terracotta` branch is being used to develop a warmer, editorial visual direction for the DineLoop OS landing page.

### Design direction

- Warm ivory backgrounds with terracotta accents.
- Clear typography and straightforward messaging.
- Restaurant-focused photography.
- More deliberate spacing, hierarchy, and calls to action.
- A consistent visual language across the landing page.

### Current progress

- [x] Hero section updated with the terracotta/editorial direction.
- [ ] Remaining landing-page sections to be redesigned for visual consistency.
- [ ] Responsive and cross-browser review.
- [ ] Build and type-check verification.

**Scope note:** At this stage, the redesign is limited to the hero section. The other landing-page sections are still using their existing designs.

## Tech Stack

- Next.js 15
- React 19
- TypeScript
- Tailwind CSS 4
- Prisma

## Getting Started

### Prerequisites

- Node.js (use a version compatible with the installed Next.js dependencies).
- npm.

### Install dependencies

```bash
npm install
```

### Start the development server

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

Some application features may require environment variables and database configuration. Check the project's existing configuration before running database-related commands.

## Available Scripts

| Command | Description |
| --- | --- |
| `npm run dev` | Start the local development server |
| `npm run build` | Generate the Prisma client and build the application |
| `npm run start` | Start the production server |
| `npm run typecheck` | Run the TypeScript type check |
| `npm run test` | Run the test suite |

## Links

- Live website: [https://dineloop-os.vercel.app/](https://dineloop-os.vercel.app/)
- Original repository: [codefix-tech/dineloop-os](https://github.com/codefix-tech/dineloop-os)
- Redesign branch: [redesign/full-site-terracotta](https://github.com/Hardikvats713/dineloop-os/tree/redesign/full-site-terracotta)

The live website link points to the currently deployed site; it may not include the in-progress branch changes.

## Contributing

Please keep redesign work on the dedicated redesign branch and avoid committing unfinished visual changes directly to `main`. Before submitting a pull request, review the changed files and run the relevant checks.
