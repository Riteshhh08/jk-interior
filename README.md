# JK Interior

## Project Overview
JK Interior is a premium marketing website for a residential interior design business based in Kharghar Sector 12, Navi Mumbai. The site showcases portfolio work, explains services, presents the studio story and captures new enquiries through a validated contact form that submits to Web3Forms.

| Technology | Version | Purpose |
| --- | --- | --- |
| Next.js | 14.x | App Router site framework |
| React | 18.x | UI rendering |
| TypeScript | 5.x | Strict typing |
| SCSS Modules | Sass 1.x | Component-scoped styling |
| Framer Motion | 11.x | Page and UI animation |
| GSAP | 3.x | Scroll-triggered reveals |
| Lenis | 1.x | Smooth scrolling |
| React Hook Form | 7.x | Form state management |
| Zod | 3.x | Form validation |
| Web3Forms | API | Email delivery for enquiries |

## Prerequisites
- Node.js 20+
- npm 10+
- Git
- Docker Desktop (optional)
- A Web3Forms access key

## Quick Start
```bash
git clone <your-repo-url>
cd jk-interior
npm install
cp .env.example .env.local
npm run dev
```

Update `.env.local` before using the contact form.

## Environment Variables
| Variable | Description | Where to get it |
| --- | --- | --- |
| `NEXT_PUBLIC_WEB3FORMS_KEY` | Web3Forms public access key used to send contact enquiries | Your Web3Forms dashboard |
| `NEXT_PUBLIC_SITE_URL` | Public website URL used for SEO and metadata | Your deployed domain |

## Local Development
- Run `npm run dev` and open `http://localhost:3000`.
- `npm run lint` checks code quality.
- `npm run typecheck` runs `tsc --noEmit`.
- `npm run build` creates the production build.
- `npm run start` serves the built app locally.

## Running with Docker
```bash
docker-compose up --build
```

The app is exposed at `http://localhost:3000`. Source files are mounted into the container, so local edits are reflected during development.

## Deployment
1. Push the repository to GitHub.
2. Create a new Vercel project or any Node-compatible host.
3. Add `NEXT_PUBLIC_WEB3FORMS_KEY` and `NEXT_PUBLIC_SITE_URL` to the environment settings.
4. Deploy the `main` branch.
5. Point your domain to the deployment and update `NEXT_PUBLIC_SITE_URL`.

## Adding Portfolio Photos
1. Place optimized images inside `public/images/portfolio/`.
2. Update the filenames and descriptions in `data/portfolio.ts`.
3. If needed, replace the homepage hero image or hero video in `public/images/`.

## Project Structure
- `app/`: routes, layouts, metadata and API route.
- `components/`: reusable UI, layout blocks and page sections.
- `data/`: portfolio, services and testimonials content.
- `lib/`: animations, validation and hooks.
- `public/`: photos, video, robots and sitemap.
- `styles/`: shared Sass tokens and global styles.

## Performance Targets
- LCP under 2.5s on a standard broadband mobile profile.
- WebP or AVIF where possible for portfolio imagery.
- Lazy-loaded gallery images and only one priority hero image.

## License
MIT
