# Wireframes — BaliGO Pre-Launch Website

> Sprint 0 planning document. Low-fidelity wireframe descriptions for each page.
> These are structural descriptions only — no visual design, no code.

## 1. Wireframe Conventions

- Layout described top-to-bottom, section by section
- Components marked as **Astro** (static) or **React Island** (interactive)
- Breakpoints: Mobile (≤768px), Tablet (769–1024px), Desktop (>1024px)
- No color, imagery, or typography specified here (see `DESIGN_SYSTEM.md`)
- Navigation per AD-12: Global Search Pill, Mobile Bottom Nav, Desktop Top Nav, safe areas, 44px touch targets

## 2. Home Page (`/`)

### Layout: Single column, centered content container (max-width 1200px)

#### Desktop (>1024px)
1. **Header** (Astro)
   - Logo (left)
   - Global Search Pill (center): WHERE, WHEN, WHAT, WHO — inline
   - Desktop Top Nav links: Tours, About, Contact (right)
   - Language selector (future, disabled)
   - Login (future, disabled)

2. **Hero Section** (Astro)
   - Heading: BaliGO value proposition (AD-3 tagline approved: "Discover Bali Beyond the Ordinary")
   - Subheading: short descriptive paragraph
   - Primary CTA button: "Explore Tours"
   - Secondary CTA link: "Contact Us"
   - Background: hero image placeholder

3. **Featured Tours Section** (Astro)
   - Section heading: "Popular Tours"
   - Grid: 3 tour cards (mobile: 1 column, tablet: 2, desktop: 3)
   - Each card: image placeholder, title, location, duration, price placeholder, CTA link

4. **Why BaliGO Section** (Astro)
   - 3 feature icons with heading + short description each

5. **CTA Section** (Astro)
   - Heading + short paragraph
   - Primary CTA button: "Start Planning"

6. **Footer** (Astro)
   - Logo
   - Nav links (footer secondary)
   - Social icons (placeholders)
   - Copyright text

#### Mobile (≤768px)
1. **Header** (Astro)
   - Logo (left)
   - Global Search Pill (center, collapsed to icon or single-line): WHERE, WHEN, WHAT, WHO
   - No desktop top nav

2. **Hero Section** (Astro) — same as desktop, stacked
   - Text centered, stacked

3. **Featured Tours Section** (Astro) — grid collapses to single column

4. **Why BaliGO Section** (Astro) — stacked

5. **CTA Section** (Astro) — stacked

6. **Footer** (Astro) — same as desktop

7. **Mobile Bottom Navigation** (React Island, `client:idle`, fixed bottom)
   - 5 tabs: Discover (Home), Explore (Tours), Saved (disabled, coming soon), Trips (disabled, coming soon), Profile (disabled, coming soon)
   - Minimum 44x44px touch targets
   - iOS/Android safe areas handled via CSS `env(safe-area-inset-bottom)`
   - Non-functional tabs (Saved, Trips, Profile) visually distinct — disabled state, "Coming soon" tooltip

#### Tablet (769–1024px)
- Hybrid: Global Search Pill expanded, Desktop Top Nav present, Mobile Bottom Nav hidden

## 3. Tours Listing Page (`/tours`)

### Layout

#### Desktop
1. **Header** (same as Home)
2. **Page Header** (Astro)
   - Page title: "Tours"
   - Short description paragraph
3. **Filter Bar** (Astro + potential React island)
   - Filter chips: **All, BaliGO Tours, BaliGO Experiences, BaliGO Activities, BaliGO Culinary, BaliGO Workshops & Classes, BaliGO Retreats, BaliGO Mobility, BaliGO Hospitality** (mapped to eight categories AD-10)
   - Sort dropdown: Price (low/high), Duration, Name
4. **Tour Grid** (Astro)
   - Grid of tour cards (same card component as Home Featured Tours)
   - Pagination or "Load more" placeholder
5. **Footer** (same as Home)

#### Mobile
1. **Header** (same as Home mobile)
2. **Page Header** (Astro)
3. **Filter Bar** (Astro) — scrolls horizontally or stacks vertically
4. **Tour Grid** (Astro) — single column
5. **Footer** (same as Home)
6. **Mobile Bottom Navigation** (same as Home)

## 4. Tour Detail Page (`/tours/[slug]`)

### Layout

#### Desktop
1. **Header** (same as Home)
2. **Hero Image** (Astro)
   - Full-width tour image placeholder
   - Overlay: tour title, location badge
3. **Tour Details** (Astro, two-column on desktop, single on mobile)
   - Left column:
     - Description (rich text from Markdown)
     - Highlights (bullet list)
     - Includes / Excludes (two lists)
   - Right column (sticky on desktop):
     - Key facts: Duration, Group size, Difficulty, Price placeholder
     - Primary CTA button: "Book This Tour" (disabled/placeholder state — booking is future scope)
     - Secondary CTA link: "Contact for inquiry"
4. **Related Tours** (Astro)
   - Section heading: "You might also like"
   - Horizontal scroll or grid of 3 related tour cards
5. **Footer** (same as Home)

#### Mobile
1. **Header** (same as Home mobile)
2. **Hero Image** (Astro) — full width
3. **Tour Details** (Astro) — stacked vertically
   - All content in single column
4. **Related Tours** (Astro) — horizontal scroll
5. **Footer** (same as Home)
6. **Mobile Bottom Navigation** (same as Home)
   - CTA card spans full width at bottom of scroll (above bottom nav)

### Mobile Adjustments
- Details stack vertically
- CTA card spans full width at bottom of scroll (above bottom nav)
- Safe areas: content padding respects `env(safe-area-inset-bottom)`

## 5. About Page (`/about`)

### Layout

#### Desktop
1. **Header** (same as Home)
2. **Hero** (Astro)
   - Page title: "About BaliGO"
   - Short intro paragraph
3. **Our Story** (Astro)
   - Heading + paragraph text
   - Image placeholder (left or right, alternating)
4. **Mission / Values** (Astro)
   - 3-4 value items with icon placeholder + text
5. **Footer** (same as Home)

#### Mobile
1. **Header** (same as Home mobile)
2. **Hero** (Astro) — stacked
3. **Our Story** (Astro) — stacked
4. **Mission / Values** (Astro) — stacked
5. **Footer** (same as Home)
6. **Mobile Bottom Navigation** (same as Home)

## 6. Contact Page (`/contact`)

### Layout

#### Desktop
1. **Header** (same as Home)
2. **Page Header** (Astro)
   - Page title: "Contact Us"
3. **Contact Form** (Astro + React island, `client:load`)
   - Form fields: Name, Email, Subject, Message
   - Submit button: "Send Inquiry"
   - Form state: static UI only — submission handler is a placeholder (future: serverless function)
4. **Contact Info** (Astro)
   - Address placeholder
   - Email placeholder
   - WhatsApp / phone placeholder
   - Map placeholder (static image or embed placeholder)
5. **Footer** (same as Home)

#### Mobile
1. **Header** (same as Home mobile)
2. **Page Header** (Astro)
3. **Contact Form** (Astro + React island) — stacked
4. **Contact Info** (Astro) — stacked
5. **Footer** (same as Home)
6. **Mobile Bottom Navigation** (same as Home)

### Form Validation (React island)
- Required field indicators
- Email format validation (client-side only)
- Success/error message placeholders

## 7. FAQ Page (`/faq`)

### Layout

#### Desktop
1. **Header** (same as Home)
2. **Page Header** (Astro)
   - Page title: "Frequently Asked Questions"
3. **FAQ Accordion** (Astro + React island, `client:idle`)
   - List of question/answer pairs
   - Each item: question (button), answer (collapsible content)
   - Default: all collapsed
4. **Footer** (same as Home)

#### Mobile
1. **Header** (same as Home mobile)
2. **Page Header** (Astro)
3. **FAQ Accordion** (Astro + React island) — full width
4. **Footer** (same as Home)
5. **Mobile Bottom Navigation** (same as Home)

## 8. Legal Pages (`/privacy`, `/terms`)

### Layout

#### Desktop
1. **Header** (same as Home)
2. **Page Header** (Astro)
   - Page title
3. **Content** (Astro)
   - Rich text content (placeholder text — legal content to be provided by Product Owner)
4. **Footer** (same as Home)

#### Mobile
1. **Header** (same as Home mobile)
2. **Page Header** (Astro)
3. **Content** (Astro) — readable single column
4. **Footer** (same as Home)
5. **Mobile Bottom Navigation** (same as Home)

## 9. 404 Page (`/404`)

### Layout

#### Desktop
1. **Header** (same as Home)
2. **Error Section** (Astro)
   - Heading: "Page Not Found"
   - Short message
   - Link button: "Return Home"
3. **Footer** (same as Home)

#### Mobile
1. **Header** (same as Home mobile)
2. **Error Section** (Astro) — centered
3. **Footer** (same as Home)
4. **Mobile Bottom Navigation** (same as Home)

## 10. Shared Components

| Component | Tech | Pages Used | Notes |
|-----------|------|------------|-------|
| Header / Nav | Astro | All | Global Search Pill + Desktop Top Nav (desktop); Search Pill only (mobile) |
| Mobile Bottom Nav | React Island | Mobile only | 5 tabs: Discover, Explore, Saved, Trips, Profile (3 disabled in MVP) |
| Footer | Astro | All | Static |
| Tour Card | Astro | Home, Tours, Tour Detail | Reusable card component |
| CTA Button | Astro | All | Primary/secondary variants |
| Form | Astro + React Island | Contact | Placeholder submission handler |
| Accordion | Astro + React Island | FAQ | Collapsible Q&A |

## 11. Decisions Requiring Confirmation

- [ ] Whether the Contact form has a real submission endpoint in MVP or remains a placeholder
- [ ] Whether tour cards include real pricing or "Contact for pricing" placeholder
- [ ] Whether the site includes a blog section (deferred)
- [ ] Exact filter categories for Tours listing (mapped to AD-10 eight categories)
- [ ] Visual treatment for non-functional bottom nav tabs (Saved, Trips, Profile)
- [ ] Global Search Pill: single-line vs expanded on mobile