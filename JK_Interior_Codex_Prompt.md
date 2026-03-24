# JK Interior — Full Website Build Prompt for Codex

---

## ROLE

You are a senior full-stack engineer and UI/UX architect. Your task is to scaffold and build the complete production-ready website for **JK Interior** — a premium residential interior design studio based in Mumbai, India. This is a greenfield project. Build everything from scratch with no shortcuts.

---

## PROJECT OVERVIEW

**Brand:** JK Interior
**Tagline:** Where Every Space Tells Your Story.
**Industry:** Residential interior design — luxury, premium tone
**Primary goal:** Showcase portfolio, attract clients, capture leads via contact form
**Target audience:** Homeowners in Mumbai / Navi Mumbai looking for full-home interior work

---

## TECH STACK — MANDATORY, NO SUBSTITUTIONS

### Frontend
- **Framework:** React 18+ with TypeScript (strict mode)
- **Build tool:** Vite 5+
- **Styling:** SCSS Modules (no CSS-in-JS, no Tailwind)
- **Animation:** Framer Motion 11+ for all page transitions, scroll reveals, and micro-interactions
- **Language:** TypeScript throughout — no `.js` files in `/frontend/src`
- **Linting:** ESLint + Prettier pre-configured
- **Font loading:** Google Fonts via `@fontsource` npm packages (not CDN links)

### Backend / API
- **Runtime:** Node.js 20 LTS
- **Framework:** Azure Functions v4 (HTTP trigger) with TypeScript
- **Email delivery:** Resend SDK (`resend` npm package)
- **Validation:** Zod for all request body validation
- **Environment:** All secrets via `.env` + Azure App Settings (never hardcoded)

### Infrastructure & Deployment
- **Hosting:** Azure Static Web Apps (Free tier)
- **Functions:** Azure Functions (bundled with Static Web Apps)
- **Storage:** Azure Blob Storage (for photos and video, CDN-enabled)
- **CI/CD:** GitHub Actions — auto-deploy on push to `main`
- **Containerisation:** Docker + docker-compose for local development only
- **Config:** `staticwebapp.config.json` for routing, headers, auth rules

### Domain & SSL
- Custom domain support ready (e.g. `jkinterior.work`)
- Azure Static Web Apps provides free SSL — document the domain binding steps in README

---

## REPOSITORY STRUCTURE

Scaffold exactly this structure — no deviations:

```
jk-interior/
├── frontend/
│   ├── src/
│   │   ├── assets/
│   │   ├── components/
│   │   │   ├── Navbar/
│   │   │   ├── Footer/
│   │   │   ├── Hero/
│   │   │   ├── PortfolioGrid/
│   │   │   ├── PortfolioCard/
│   │   │   ├── ServiceCard/
│   │   │   ├── ContactForm/
│   │   │   └── AnimatedSection/
│   │   ├── pages/
│   │   │   ├── Home.tsx
│   │   │   ├── Portfolio.tsx
│   │   │   ├── Services.tsx
│   │   │   ├── About.tsx
│   │   │   └── Contact.tsx
│   │   ├── hooks/
│   │   │   ├── useContactForm.ts
│   │   │   └── useScrollReveal.ts
│   │   ├── lib/
│   │   │   └── animations.ts
│   │   ├── styles/
│   │   │   ├── _variables.scss
│   │   │   ├── _typography.scss
│   │   │   ├── _mixins.scss
│   │   │   └── global.scss
│   │   ├── types/
│   │   │   └── index.ts
│   │   ├── data/
│   │   │   ├── portfolio.ts
│   │   │   └── services.ts
│   │   ├── App.tsx
│   │   └── main.tsx
│   ├── public/
│   ├── index.html
│   ├── vite.config.ts
│   ├── tsconfig.json
│   └── package.json
│
├── api/
│   ├── src/
│   │   ├── functions/
│   │   │   └── contact.ts
│   │   └── lib/
│   │       ├── validate.ts
│   │       └── mailer.ts
│   ├── host.json
│   ├── local.settings.json.example
│   ├── tsconfig.json
│   └── package.json
│
├── docker/
│   ├── Dockerfile.frontend
│   └── Dockerfile.api
│
├── .github/
│   └── workflows/
│       └── azure-static-web-apps.yml
│
├── staticwebapp.config.json
├── docker-compose.yml
├── .env.example
├── .gitignore
├── .eslintrc.json
├── .prettierrc
└── README.md
```

---

## PAGE-BY-PAGE SPECIFICATIONS

### 1. Home Page (`/`)

**Hero Section**
- Full-viewport height, background large interior photo (placeholder path: `/assets/hero-entrance-wall.jpg`)
- Dark gradient overlay rgba(0,0,0,0.45) from bottom
- Headline: `Where Every Space Tells Your Story.` — Cormorant Garamond 72px italic white
- Subheadline: `Crafted Interiors. Lived-In Luxury.` — Montserrat 300 20px rgba(255,255,255,0.75)
- CTA: `Explore Our Work` → `/portfolio`
- Framer Motion: headline fades up with stagger, CTA slides in 0.6s delay

**Stats Bar**
- 3 stats: `200+ Projects Completed` · `10+ Years Experience` · `Mumbai & Navi Mumbai`
- Dark background #1A1410, gold text #C9A96E
- Count-up animation on scroll into view

**Portfolio Preview** — 6 featured cards in 3-column grid, CTA to `/portfolio`

**Services Preview** — 3 service cards, CTA to `/services`

**Contact CTA Banner** — `Ready to Transform Your Home?` + `Get In Touch` → `/contact`

---

### 2. Portfolio Page (`/portfolio`)

**Filter bar:** All · Entrance & Foyer · Living Room & Hall · Bedroom · Kitchen

**Grid:** 4-col desktop, 2-col tablet, 1-col mobile. Framer Motion AnimatePresence for filter transitions.

**Lightbox:** Full-screen modal with Framer Motion `layoutId` shared element transition.

**Portfolio TypeScript interface:**

```typescript
export type RoomCategory = 'entrance' | 'hall' | 'bedroom' | 'kitchen';

export interface PortfolioItem {
  id: string;
  title: string;
  filename: string;
  category: RoomCategory;
  description: string;
  elements: string[];
  featured: boolean;
}
```

**All 16 portfolio items — populate `portfolio.ts` with:**

```typescript
export const portfolioItems: PortfolioItem[] = [
  {
    id: 'entrance-01',
    title: 'Entrance Wall & Foyer Overview',
    filename: 'entrance-foyer-wall-panels-overview.jpg',
    category: 'entrance',
    featured: true,
    description: 'A full-length entrance corridor dressed in soft ivory wall panels with vertically inlaid copper accent strips. Wall-mounted square uplighters cast sculpted diamond patterns across the panelling, creating an interplay of shadow and warmth. The oval arched mirror door and built-in shoe cabinet with brass pulls complete a foyer that feels curated, calm and unmistakably refined.',
    elements: ['Ivory Wall Panelling', 'Copper Inlay Strips', 'X-Pattern Wall Lights', 'Oval Mirror Door', 'Built-in Shoe Cabinet', 'Brass Hardware'],
  },
  {
    id: 'entrance-02',
    title: 'Entrance Detail: Glass & Panel Module',
    filename: 'entrance-fluted-glass-panel-detail.jpg',
    category: 'entrance',
    featured: false,
    description: 'A close study of the entrance glass and panel module — glossy ivory shutters framed with copper-toned profiles, paired with a wide backlit mirror unit and soft under-counter LED warmth. The composition demonstrates the precision of hardware integration and the layered depth that separates bespoke work from the ordinary.',
    elements: ['Glossy Shutter Panels', 'Copper Frame Profiles', 'Backlit Mirror', 'Under-counter LED'],
  },
  {
    id: 'hall-01',
    title: 'Hall Overview: TV Unit & False Ceiling',
    filename: 'hall-tv-unit-false-ceiling-overview.jpg',
    category: 'hall',
    featured: true,
    description: 'A wide view of the living room capturing the drama of the false ceiling — a tiered POP design with a glowing floral laser-cut centrepiece and continuous cool-white LED cove lighting. Below, a crockery unit with illuminated glass shelves flanks a central mirror panel against a rich fluted dark wood feature wall. Grand, considered and deeply personal.',
    elements: ['Tiered False Ceiling', 'Laser-Cut Floral Panel', 'LED Cove Lighting', 'Dark Fluted Wood Wall', 'Illuminated Crockery Unit', 'Central Mirror Panel'],
  },
  {
    id: 'hall-02',
    title: 'Hall False Ceiling — Wide Angle',
    filename: 'hall-false-ceiling-led-cove-wide.jpg',
    category: 'hall',
    featured: false,
    description: 'A wide-angle view of the complete hall showing the extraordinary double-drop ceiling — inner cove with warm gold LED strips framing the mandala-style centrepiece, outer cove glowing cool and sharp against white. The full room composition reveals the spatial ambition: crockery unit to the left, accent-lit panel walls, and a glimpse into the adjoining passage.',
    elements: ['Double-Drop POP Ceiling', 'Warm + Cool LED Layers', 'Mandala Centrepiece', 'Full Room Composition'],
  },
  {
    id: 'hall-03',
    title: 'TV Unit with Crockery Cabinets — Angle 1',
    filename: 'hall-tv-unit-crockery-cabinets-angle1.jpg',
    category: 'hall',
    featured: true,
    description: 'The TV wall in its full breadth — a large slab of book-matched rose marble texture as the TV panel backdrop, set within a dark fluted wooden frame. Flanking it on both sides are warm-lit display cabinets with glass shelves and copper-finish frames. The base unit grounds the composition with cream drawers and textured cabinet fronts in warm terracotta tones.',
    elements: ['Rose Marble TV Panel', 'Dark Fluted Wood Frame', 'Copper Frame Cabinets', 'Glass Shelf Display Units', 'Cream Base Unit'],
  },
  {
    id: 'hall-04',
    title: 'TV Unit with Crockery Cabinets — Angle 2',
    filename: 'hall-tv-unit-crockery-cabinets-angle2.jpg',
    category: 'hall',
    featured: false,
    description: 'A second perspective of the TV wall showing the passage connection — the space flows seamlessly into the interior with the arched passage framed in matching dark fluted wood. This image best communicates how the joinery design creates spatial continuity throughout the home.',
    elements: ['Spatial Continuity', 'Arched Passage Frame', 'Matching Joinery Language'],
  },
  {
    id: 'hall-05',
    title: 'Crockery & Display Unit Full View',
    filename: 'hall-crockery-display-unit-full-view.jpg',
    category: 'hall',
    featured: false,
    description: 'A straight-on view of the full-width crockery and display unit — six glass-paned cabinet sections framed in copper-finish profiles, each internally lit to a warm amber. The central mirror section with etched diamond motif brings visual depth, while the lower storage drawers with textured fronts balance utility with elegance.',
    elements: ['6-Section Display Unit', 'Amber Internal Lighting', 'Etched Diamond Mirror', 'Textured Drawer Fronts', 'Copper Profile Frames'],
  },
  {
    id: 'hall-06',
    title: 'Feature Wall: 3D Texture & Gold Panel',
    filename: 'hall-feature-wall-3d-texture-gold-panel.jpg',
    category: 'hall',
    featured: true,
    description: 'A bold feature wall composition showing three distinct materials in perfect dialogue: an off-white 3D geometric tile wall bathed in warm backlight, a centre panel in muted taupe fabric with a glowing U-shaped LED arch, and a tall vertical column of hammered gold-finish tiles. A statement wall that is the art.',
    elements: ['3D Geometric Tile Wall', 'Fabric Panel', 'U-Arch LED Detail', 'Hammered Gold Column', 'LED Cove Ceiling'],
  },
  {
    id: 'bedroom-01',
    title: 'Master Bedroom: Gold Headboard Wall',
    filename: 'master-bedroom-gold-headboard-wall.jpg',
    category: 'bedroom',
    featured: true,
    description: 'The master bedroom headboard wall designed in a rich champagne gold palette. A padded fabric headboard in warm blush-beige sits beneath a full-height mirror panel arrangement divided by vertical gold strips, with LED cove lighting that floods the wall in luxurious amber. A bedroom that feels like a five-star suite tailored just for you.',
    elements: ['Champagne Gold Palette', 'Padded Fabric Headboard', 'Full-Height Mirror Wall', 'Vertical Gold Dividers', 'Amber LED Cove Light'],
  },
  {
    id: 'bedroom-02',
    title: 'Bedroom 2: Rose Velvet Headboard & LED Arch',
    filename: 'bedroom2-rose-velvet-headboard-led-arch.jpg',
    category: 'bedroom',
    featured: true,
    description: 'An intimate bedroom composition where a rose-blush upholstered headboard sits beneath an arch of warm LED light, the curve soft and elegant against the angular diagonal mirror panels behind it. Flanked by a glass-shelf display unit and a full-height smoked glass wardrobe, this bedroom balances romance with practicality.',
    elements: ['Rose Velvet Headboard', 'Arch LED Frame', 'Diagonal Mirror Panels', 'Smoked Glass Wardrobe', 'Glass Shelf Unit'],
  },
  {
    id: 'bedroom-03',
    title: 'Bedroom 2: Wardrobe & Side Unit Detail',
    filename: 'bedroom2-wardrobe-side-unit-detail.jpg',
    category: 'bedroom',
    featured: false,
    description: 'Full-height smoked glass sliding wardrobes in a champagne frame, a compact open display niche with glass shelves, and a wall-mounted study-dressing console. A soft LED strip runs the perimeter, keeping the atmosphere luxuriously lit without a single harsh glare.',
    elements: ['Smoked Glass Wardrobe', 'Champagne Frame', 'Open Display Niche', 'Wall-Mounted Console', 'Perimeter LED Strip'],
  },
  {
    id: 'bedroom-04',
    title: 'Bedroom 3: Deep Burgundy Headboard',
    filename: 'bedroom3-burgundy-headboard-marble-platform.jpg',
    category: 'bedroom',
    featured: true,
    description: 'A full row of tall, rounded scallop-top upholstered panels in deep burgundy velvet run the entire width of the bed, each panel rising with pillar-like confidence. The marble platform, the glass shelf niche and the gold-framed mirror wardrobe to the right form a space that is equal parts bold and serene.',
    elements: ['Burgundy Velvet Panels', 'Scallop-Top Profile', 'White Marble Platform', 'Glass Shelf Niche', 'Gold Mirror Wardrobe'],
  },
  {
    id: 'bedroom-05',
    title: 'Bedroom 3: Marble Dressing & Study Unit',
    filename: 'bedroom3-marble-dressing-study-unit.jpg',
    category: 'bedroom',
    featured: false,
    description: 'A built-in marble-finish study-cum-dressing unit with dark walnut frame accents, scalloped decorative cornice at the top and internal LED under-shelf lighting. Three overhead storage shutters in book-matched marble laminate sit above a dual-section floating counter. Functional, composed and quietly opulent.',
    elements: ['Marble-Finish Laminate', 'Dark Walnut Frame', 'Scallop Cornice Detail', 'Under-shelf LED Light', 'Floating Counter'],
  },
  {
    id: 'kitchen-01',
    title: 'Modular Kitchen: Studio-Style Work Corner',
    filename: 'kitchen-studio-style-modular-work-corner.jpg',
    category: 'kitchen',
    featured: true,
    description: 'A striking studio-style modular kitchen corner where design takes centre stage. A large backlit circular mirror framed in warm halo light anchors the geometric mosaic tile wall. Opposite, a custom wardrobe partition in slate grey with arched profile cut-outs and rose-gold circular mirror inserts doubles as a room divider.',
    elements: ['Backlit Circular Mirror', 'Mosaic Geometric Backsplash', 'Arched Partition Panel', 'Rose-Gold Mirror Inserts', 'Textured Grey Cabinets', 'Warm Halo LED'],
  },
  {
    id: 'kitchen-02',
    title: 'Modular Kitchen: Full Cabinet View',
    filename: 'kitchen-full-cabinet-ceiling-view.jpg',
    category: 'kitchen',
    featured: false,
    description: 'A full-height view of the kitchen upper and lower cabinet arrangement — glossy grey-green shutters with minimal black handles and a smoke-glass central panel, under-cabinet warm LED lighting casting a golden glow on the marble backsplash below.',
    elements: ['Glossy Grey-Green Shutters', 'Smoke Glass Panel', 'Marble Backsplash', 'Under-cabinet LED', 'Recessed Ceiling Lights'],
  },
  {
    id: 'kitchen-03',
    title: 'Modular Kitchen: Sink Counter & Storage',
    filename: 'kitchen-sink-counter-upper-cabinets.jpg',
    category: 'kitchen',
    featured: false,
    description: 'A practical yet polished L-shaped kitchen sink counter in deep charcoal granite topped with a marble-veined backsplash. Above, a full run of handleless glossy overhead cabinets with smoked glass panels are warmly lit from beneath. The balcony sliding door floods the space with natural light.',
    elements: ['Charcoal Granite Counter', 'Marble Backsplash', 'Handleless Cabinet Shutters', 'Smoked Glass Overhead', 'Natural Light Access'],
  },
];
```

---

### 3. Services Page (`/services`)

**Services interface:**

```typescript
export interface Service {
  id: string;
  number: string;
  title: string;
  description: string;
  icon: string;
}
```

**Populate `services.ts` with:**

```typescript
export const services: Service[] = [
  { id: 'false-ceiling', number: '01', title: 'False Ceiling Design', icon: 'Layers', description: 'Multi-level POP ceilings, LED cove lighting, laser-cut panels, and recessed lighting plans that transform the ceiling into the room\'s finest feature.' },
  { id: 'modular-kitchen', number: '02', title: 'Modular Kitchen', icon: 'ChefHat', description: 'Fully custom L-shaped, U-shaped and parallel kitchen layouts with premium shutters, marble or granite counters, and integrated under-cabinet lighting.' },
  { id: 'bedroom', number: '03', title: 'Bedroom Interior', icon: 'Bed', description: 'Upholstered headboards, built-in wardrobes, dressing units, feature walls and ambient lighting systems — every bedroom designed for the life lived in it.' },
  { id: 'living-room', number: '04', title: 'Living Room & Hall', icon: 'Sofa', description: 'TV units, crockery cabinets, display shelves, feature walls and passage panelling that make your living room the heart of your home.' },
  { id: 'entrance', number: '05', title: 'Entrance & Foyer Design', icon: 'DoorOpen', description: 'Wall panelling, ambient lighting, shoe storage and decorative mirror units that make a lasting first impression from the moment the door opens.' },
  { id: 'wall-panelling', number: '06', title: 'Wall Panelling & Cladding', icon: 'PanelLeft', description: 'Fluted wood panels, fabric wall upholstery, 3D textured tiles, marble laminates and custom painted finishes for walls that do more than hold the room together.' },
  { id: 'lighting', number: '07', title: 'Decorative Lighting', icon: 'Lightbulb', description: 'LED strip lighting, wall sconces, under-shelf glow, backlit mirrors and profile lighting — planned and executed as part of the overall design, not as an afterthought.' },
  { id: 'wardrobe', number: '08', title: 'Wardrobe & Storage Units', icon: 'Package', description: 'Floor-to-ceiling wardrobes with mirrored, glass or solid shutter options, optimised interiors, and seamless integration into the bedroom design language.' },
  { id: 'full-home', number: '09', title: 'Complete Home Interior', icon: 'Home', description: 'A full-home interior package — entrance to kitchen, bedroom to bathroom — one team, one vision, one standard of finish across every room.' },
];
```

---

### 4. About Page (`/about`)

Three content blocks with headings and body text:

**Who We Are:** JK Interior was born from a simple belief: that every family deserves a home that feels truly theirs. We are a team of designers, craftspeople and project managers based in Mumbai, working across residential interiors with a focus on quality, honesty and attention to detail that others overlook.

**How We Work:** We start by listening. Before a single sketch is drawn, we want to understand how you live, what you love, and what you need from your space. From there, we design and execute — keeping you informed, on budget and on time throughout the process.

**Our Promise:** We do not believe in interiors that only look good in photographs. We build spaces that hold up over years of daily life, spaces that your family grows into, spaces that feel as beautiful on Day 1,000 as they did when we handed over the keys. That is the JK Interior standard — and it is the only standard we know.

---

### 5. Contact Page (`/contact`)

**Two-column layout** — form left, info right

**Form fields with Zod validation:**

```typescript
export const contactSchema = z.object({
  name: z.string().min(2, 'Name must be at least 2 characters'),
  phone: z.string().regex(/^[6-9]\d{9}$/, 'Please enter a valid 10-digit Indian mobile number'),
  email: z.string().email('Please enter a valid email address'),
  projectType: z.enum(['full-home', 'hall', 'bedroom', 'kitchen', 'other'], {
    errorMap: () => ({ message: 'Please select a project type' }),
  }),
  message: z.string().min(20, 'Message must be at least 20 characters').max(1000, 'Message cannot exceed 1000 characters'),
  honeypot: z.string().max(0).optional(), // bot protection
});

export type ContactFormData = z.infer<typeof contactSchema>;
```

**Project type dropdown options:**
- `full-home` → Full Home Interior
- `hall` → Living Room / Hall
- `bedroom` → Bedroom
- `kitchen` → Kitchen
- `other` → Other / Not Sure Yet

**Contact info panel:**
- Phone: +91 XXXXX XXXXX (placeholder)
- Email: info@jkinterior.work (placeholder)
- Location: Mumbai & Navi Mumbai, Maharashtra
- Hours: Mon – Sat, 10 AM – 7 PM
- WhatsApp button (opens `https://wa.me/91XXXXXXXXXX`)

**Form submit flow:**
1. Client-side Zod validation on blur + on submit
2. POST `/api/contact` with JSON body
3. Loading state — button disabled, spinner
4. Success — Framer Motion thank-you animation, reset form
5. Error — show error message, keep form data

---

## BACKEND API SPECIFICATION

**File:** `api/src/functions/contact.ts`

```typescript
import { app, HttpRequest, HttpResponseInit, InvocationContext } from '@azure/functions';
import { contactSchema } from '../lib/validate';
import { sendContactEmail } from '../lib/mailer';

app.http('contact', {
  methods: ['POST', 'OPTIONS'],
  authLevel: 'anonymous',
  route: 'contact',
  handler: async (request: HttpRequest, context: InvocationContext): Promise<HttpResponseInit> => {
    // Handle CORS preflight
    if (request.method === 'OPTIONS') {
      return { status: 204, headers: corsHeaders() };
    }

    // Validate origin in production
    const origin = request.headers.get('origin') ?? '';
    const allowedOrigin = process.env.ALLOWED_ORIGIN ?? '';
    if (allowedOrigin && origin !== allowedOrigin) {
      return { status: 403, body: JSON.stringify({ error: 'Forbidden' }) };
    }

    // Parse + validate body
    const body = await request.json() as unknown;
    const result = contactSchema.safeParse(body);
    if (!result.success) {
      return {
        status: 400,
        headers: corsHeaders(),
        body: JSON.stringify({ error: 'Validation failed', issues: result.error.flatten() }),
      };
    }

    // Honeypot check
    if (result.data.honeypot) {
      return { status: 200, headers: corsHeaders(), body: JSON.stringify({ success: true }) };
    }

    // Send email
    await sendContactEmail(result.data);

    return {
      status: 200,
      headers: corsHeaders(),
      body: JSON.stringify({ success: true, message: 'Thank you. We will be in touch within 24 hours.' }),
    };
  },
});

function corsHeaders(): Record<string, string> {
  return {
    'Content-Type': 'application/json',
    'Access-Control-Allow-Origin': process.env.ALLOWED_ORIGIN ?? '*',
    'Access-Control-Allow-Methods': 'POST, OPTIONS',
    'Access-Control-Allow-Headers': 'Content-Type',
  };
}
```

**Email template in `mailer.ts`** — HTML email with:
- JK Interior header in gold (#C9A96E) on dark (#1A1410)
- Clean table layout for all form fields
- Submission time in IST (Asia/Kolkata)
- Reply-To set to submitter's email
- Subject: `New Contact from {name} — {projectType}`

---

## DESIGN SYSTEM — SCSS VARIABLES

`_variables.scss`:

```scss
$color-dark:        #1A1410;
$color-surface:     #231D17;
$color-mid:         #2E2620;
$color-gold:        #C9A96E;
$color-gold-light:  #E8D5B0;
$color-text:        #F5EFE6;
$color-muted:       #9A8A76;
$color-accent:      #8B6914;
$color-divider:     rgba(201, 169, 110, 0.25);

$font-display:      'Cormorant Garamond', Georgia, serif;
$font-body:         'Montserrat', system-ui, sans-serif;

$spacing-xs:   8px;
$spacing-sm:   16px;
$spacing-md:   24px;
$spacing-lg:   40px;
$spacing-xl:   64px;
$spacing-xxl:  96px;

$bp-mobile:    480px;
$bp-tablet:    768px;
$bp-desktop:   1200px;

$transition-fast:   0.2s ease;
$transition-base:   0.4s ease;
$transition-slow:   0.8s cubic-bezier(0.16, 1, 0.3, 1);
```

---

## ANIMATION SPECIFICATIONS

`src/lib/animations.ts`:

```typescript
import type { Variants } from 'framer-motion';

export const fadeUpVariant: Variants = {
  hidden: { opacity: 0, y: 40 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.8, ease: [0.16, 1, 0.3, 1] } },
};

export const staggerContainer: Variants = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.12 } },
};

export const cardVariant: Variants = {
  hidden: { opacity: 0, y: 30 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: 'easeOut' } },
};

export const pageVariant: Variants = {
  initial: { opacity: 0 },
  animate: { opacity: 1, transition: { duration: 0.5 } },
  exit: { opacity: 0, transition: { duration: 0.3 } },
};
```

All scroll-triggered: `whileInView` with `viewport={{ once: true, margin: '-80px' }}`.
Page transitions: `<AnimatePresence mode="wait">` in `App.tsx`.
Reduced motion: check `window.matchMedia('(prefers-reduced-motion: reduce)')` and pass empty variants if true.

---

## DOCKER CONFIGURATION

**`docker/Dockerfile.frontend`** — multi-stage:
```
Stage 1 (build): node:20-alpine, WORKDIR /app, COPY frontend/, RUN npm ci && npm run build
Stage 2 (serve): nginx:alpine, COPY --from=build /app/dist /usr/share/nginx/html, COPY nginx.conf /etc/nginx/conf.d/default.conf, EXPOSE 80
```

`nginx.conf` must include: `try_files $uri $uri/ /index.html;` for SPA routing.

**`docker/Dockerfile.api`**:
```
FROM node:20-alpine, install azure-functions-core-tools@4 globally, WORKDIR /app, COPY api/, RUN npm ci && npm run build, EXPOSE 7071, CMD ["func", "start"]
```

**`docker-compose.yml`** — local dev:
```yaml
version: '3.9'
services:
  frontend:
    build: { context: ., dockerfile: docker/Dockerfile.frontend }
    ports: ["5173:80"]
    volumes: ["./frontend/src:/app/src"]
  api:
    build: { context: ., dockerfile: docker/Dockerfile.api }
    ports: ["7071:7071"]
    env_file: .env
networks:
  default:
    driver: bridge
```

---

## GITHUB ACTIONS CI/CD

`.github/workflows/azure-static-web-apps.yml`:

```yaml
name: Azure Static Web Apps CI/CD

on:
  push:
    branches: [main]
  pull_request:
    types: [opened, synchronize, reopened, closed]
    branches: [main]

jobs:
  build_and_deploy:
    if: github.event_name == 'push' || (github.event_name == 'pull_request' && github.event.action != 'closed')
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v4
      - uses: actions/setup-node@v4
        with:
          node-version: '20'
          cache: 'npm'
          cache-dependency-path: frontend/package-lock.json
      - name: Build frontend
        run: cd frontend && npm ci && npm run build
      - name: Build API
        run: cd api && npm ci && npm run build
      - uses: Azure/static-web-apps-deploy@v1
        with:
          azure_static_web_apps_api_token: ${{ secrets.AZURE_STATIC_WEB_APPS_API_TOKEN }}
          repo_token: ${{ secrets.GITHUB_TOKEN }}
          action: upload
          app_location: /frontend
          api_location: /api
          output_location: dist

  close_pull_request:
    if: github.event_name == 'pull_request' && github.event.action == 'closed'
    runs-on: ubuntu-latest
    steps:
      - uses: Azure/static-web-apps-deploy@v1
        with:
          azure_static_web_apps_api_token: ${{ secrets.AZURE_STATIC_WEB_APPS_API_TOKEN }}
          action: close
```

---

## AZURE STATIC WEB APPS CONFIG

`staticwebapp.config.json`:

```json
{
  "routes": [
    { "route": "/api/*", "allowedRoles": ["anonymous"] },
    { "route": "/*", "serve": "/index.html", "statusCode": 200 }
  ],
  "responseOverrides": {
    "404": { "rewrite": "/index.html", "statusCode": 200 }
  },
  "globalHeaders": {
    "X-Content-Type-Options": "nosniff",
    "X-Frame-Options": "SAMEORIGIN",
    "X-XSS-Protection": "1; mode=block",
    "Referrer-Policy": "strict-origin-when-cross-origin",
    "Permissions-Policy": "camera=(), microphone=(), geolocation=()",
    "Cache-Control": "public, max-age=31536000, immutable"
  }
}
```

---

## .env.example

```env
# Resend (https://resend.com) — free 3,000 emails/month
RESEND_API_KEY=re_xxxxxxxxxxxxxxxxxxxx

# Email addresses
OWNER_EMAIL=owner@jkinterior.work
FROM_EMAIL=noreply@jkinterior.work

# Your deployed domain (no trailing slash)
ALLOWED_ORIGIN=https://jkinterior.work

# Azure Blob Storage (for photos)
AZURE_STORAGE_ACCOUNT_NAME=jkinteriorstorage
AZURE_STORAGE_CONTAINER_NAME=portfolio
AZURE_STORAGE_SAS_TOKEN=sv=2022-11-02&...
```

---

## .gitignore

```
node_modules/
dist/
.env
local.settings.json
.azure/
*.log
.DS_Store
Thumbs.db
coverage/
.vite/
```

---

## README.md — REQUIRED SECTIONS

Write a thorough README with:

1. Project Overview
2. Tech Stack table (technology, version, purpose)
3. Prerequisites (Node 20+, Docker Desktop, Azure CLI, GitHub account, Resend account)
4. Local Development Setup — exact commands step by step
5. Environment Variables — table: variable name, description, where to get it
6. Running with Docker — `docker-compose up` walkthrough
7. Deployment to Azure — step-by-step:
   - Create Azure Static Web Apps resource (free tier) in Azure Portal
   - Connect GitHub repo
   - Add environment variables in Configuration blade
   - Custom domain: CNAME record setup at your registrar
   - SSL: automatic, zero config
8. Domain Setup — recommended registrar (Namecheap), DNS records needed
9. Email Setup — Resend account creation, API key, sender domain verification
10. Folder Structure — annotated tree
11. Adding Portfolio Photos — how to rename photos, upload to Azure Blob, update portfolio.ts
12. Performance Targets — initial JS < 200KB gzipped, images WebP, LCP < 2.5s
13. License — MIT

---

## ADDITIONAL REQUIREMENTS

- `react-router-dom` v6 for routing
- `lucide-react` for icons only
- Native `fetch` — no axios
- Native `Intl.DateTimeFormat` — no moment.js
- No UI component library — all components built from scratch
- `react-helmet-async` for per-page SEO meta tags
- `loading="lazy"` + explicit `width`/`height` on all images
- Blur-up placeholder technique for portfolio images
- `robots.txt` and `sitemap.xml` via `vite-plugin-sitemap`
- 404 page with navigation back to home
- Mobile-first, test at 375px / 768px / 1200px / 1440px
- Full keyboard navigation with `:focus-visible` styles
- `prefers-reduced-motion` disables all Framer Motion animations
- WhatsApp floating button on mobile (fixed bottom-right)
- No `any` types — use `unknown` and type guards
- No `// TODO` comments — every file must be complete and functional
- All async must have `try/catch` with typed error handling

---

## DELIVERABLES CHECKLIST

- [ ] `npm run dev` starts frontend on localhost:5173
- [ ] `docker-compose up` starts both services
- [ ] Contact form → email delivered to owner inbox
- [ ] All 5 pages render with correct content
- [ ] Portfolio filter with AnimatePresence transitions
- [ ] Lightbox with layoutId shared element transition
- [ ] `tsc --noEmit` zero errors
- [ ] ESLint zero errors
- [ ] GitHub Actions YAML is valid
- [ ] README deployment steps accurate
- [ ] `.env.example` has all variables
- [ ] `staticwebapp.config.json` valid
- [ ] Both Dockerfiles build successfully
