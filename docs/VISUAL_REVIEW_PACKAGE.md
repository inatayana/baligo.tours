# Visual Review Package — BaliGO.tours

> **SCOPE UPDATE (BGO-ARCH-01, 2026-12-26):** References to AD-9 disabled booking CTAs are historical and
> **superseded by AD-13..AD-21** (AD-20). Visual direction and brand tokens remain valid; active booking/payment/
> admin/e-voucher flows are specified in the consolidated platform documents.

> **Owner Review Required Before Coding Begins**
> Concrete visual references and rendered mockups for Owner approval.
> 
> **Status:** Revised per Principal Architect review — UX refinements applied, visual mockups updated.

---

## 1. Brand Visual Direction

### Brand Personality
- **Authentic** — Real experiences, local voices, genuine hospitality
- **Welcoming** — Warm, inviting, inclusive
- **Knowledgeable** — Expert curation, insider access
- **Responsible** — Sustainable, respectful, community-focused

### Mood References (Approved for Inspiration)

| Reference | Approved Elements | Do Not Copy |
|-----------|-------------------|-------------|
| **Airbnb Experiences** | Clean cards, trust signals, host photos | Exact layout, specific UI patterns |
| **Culture Trip** | Storytelling, local photography | Exact color palette, typography |
| **National Geographic Travel** | Imagery quality, storytelling depth | Editorial layout, serif fonts |
| **Bali Tourism Board** | Local authenticity, color palette | Government aesthetic, official tone |

**Core Direction:** "Authentic Bali through local eyes" — curated platform where every tour tells a story through local voices.

---

## 2. Color Palette (Semantic Roles) — APPROVED

### Primary Colors
| Role | Hex | CSS Variable | Usage |
|------|-----|--------------|-------|
| **Primary** | `#0F766E` | `--color-primary` | Primary CTAs, active states, primary brand |
| **Primary Hover** | `#115E59` | `--color-primary-hover` | Hover states |
| **Primary Light** | `#CCFBF1` | `--color-primary-light` | Background accents, badges |

### Secondary Colors
| Role | Hex | CSS Variable | Usage |
|------|-----|--------------|-------|
| **Secondary** | `#D97706` | `--color-secondary` | Accent CTAs, highlights |
| **Secondary Hover** | `#B45309` | `--color-secondary-hover` | Hover states |

### Neutral Colors
| Role | Hex | CSS Variable | Usage |
|------|-----|--------------|-------|
| **Background** | `#FFFFFF` | `--color-background` | Page backgrounds |
| **Surface** | `#F8FAFC` | `--color-surface` | Card backgrounds |
| **Text Primary** | `#0F172A` | `--color-text-primary` | Primary text, headings |
| **Text Secondary** | `#475569` | `--color-text-secondary` | Body text, descriptions |
| **Text Muted** | `#94A3B8` | `--color-text-muted` | Placeholders, captions |
| **Border** | `#E2E8F0` | `--color-border` | Borders, dividers |

### Category Accent Colors (AD-10 Categories)

| Category | Accent | Usage |
|----------|--------|-------|
| BaliGO Tours | `#0F766E` | Filter chip, card accent |
| BaliGO Experiences | `#D97706` | Filter chip, card accent |
| BaliGO Activities | `#0EA5E9` | Filter chip, card accent |
| BaliGO Culinary | `#F97316` | Filter chip, card accent |
| BaliGO Workshops & Classes | `#8B5CF6` | Filter chip, card accent |
| BaliGO Retreats | `#EC4899` | Filter chip, card accent |
| BaliGO Mobility | `#64748B` | Filter chip, card accent |
| BaliGO Hospitality | `#F59E0B` | Filter chip, card accent |

---

## 2. Typography — APPROVED

| Token | Size | Weight | Usage |
|-------|------|--------|-------|
| `--text-display` | 3rem (48px) | 700 | Hero headlines |
| `--text-h1` | 2.25rem (36px) | 700 | Page titles |
| `--text-h2` | 1.875rem (30px) | 600 | Section headings |
| `--text-h3` | 1.5rem (24px) | 600 | Subsection headings |
| `--text-lg` | 1.125rem (18px) | 400 | Body large |
| `--text-base` | 1rem (16px) | 400 | Body default |
| `--text-sm` | 0.875rem (14px) | 400 | Captions, labels |
| `--text-xs` | 0.75rem (12px) | 400 | Fine print |

**Font Stack:**
- Display: `'DM Sans', system-ui, sans-serif`
- Body: System UI stack (native, performant)

---

## 3. Page Designs — Visual References

### 1. Homepage (`/`)

#### Desktop (>1024px)
```
┌─────────────────────────────────────────────────────────────┐
│ BaliGO    WHERE  WHEN  WHAT  WHO      Tours  About  Contact │
├─────────────────────────────────────────────────────────────┤
│                                                             │
│            Discover Bali Beyond the Ordinary                │  ← H1 (AD-3)
│                                                             │
│        Experience Bali through the eyes of locals —         │
│        authentic tours, hidden gems, and meaningful         │
│        connections curated by people who call this          │
│        island home.                                         │  ← Hero Subheading (Option A)
│                                                             │
│   ┌──────────────┐     ┌──────────────┐                    │
│   │ EXPLORE TOURS│     │  CONTACT US  │                    │
│   └──────────────┘     └──────────────┘                    │
│                                                             │
│         [Hero Image: Bali rice terraces at sunrise]        │
│                                                             │
├─────────────────────────────────────────────────────────────┤
│  🌟 First-Time Visitor? Let Us Guide You                   │
├─────────────────────────────────────────────────────────────┤
│  ┌──────────────────┐  ┌──────────────────┐  ┌────────────┐ │
│  │ 🏝️ Beach & Sea   │  │ 🏛️ Culture &   │  │ 🌿 Nature    │ │
│  │ Beach clubs,      │  │ Temples,       │  │ & Adventure  │ │
│  │ snorkeling,       │  │ ceremonies,    │  │ Waterfalls,  │ │
│  │ sunset cruises    │  │ cooking class  │  │ trekking,    │ │
│  │                   │  │                 │  │ cycling      │ │
│  └──────────────────┘  └──────────────────┘  └────────────┘ │
├─────────────────────────────────────────────────────────────┤
│  Popular Tours                    [View All →]              │
```

**Find Your Perfect Experience:**
- **By Interest:** 🏝️ Beach & Sea | 🏛️ Culture & Temples | 🍽️ Food & Drink | 🧘 Wellness & Retreats
- **By Traveler Type:** 👤 Solo | 👫 Couple | 👨‍👩‍👧‍👦 Family | 🎒 Backpacker | 💼 Business
- **By Duration:** ⏱️ Half-day | 🌅 Full-day | 🌙 Multi-day
- **By Budget:** 💚 Budget-friendly | 💙 Mid-range | 💜 Premium

|  Popular Tours                    [View All →]              |
|  ┌─────────────┐  ┌─────────────┐  ┌─────────────┐         │
|  │ [Image]     │  │ [Image]     │  │ [Image]     │         │
|  │ Ubud Rice   │  │ Mount Batur │  │ Tegallalang │         │
|  │ Terrace     │  │ Sunrise     │  │ Swing       │         │
|  │ Tours       │  │ Trek        │  │ Experience  │         │
|  │ 🏷️ Tours    │  │ 🏷️ Nature  │  │ 🏷️ Activities│         │
|  │ Contact for │  │ Contact for │  │ Contact for │         │
|  │ pricing     │  │ pricing     │  │ pricing     │         │
|  └─────────────┘  └─────────────┘  └─────────────┘         │
```

### Mobile (≤768px)
```
┌─────────────────────────┐
│ BaliGO    🔍 WHERE...   │  ← Collapsed Search Pill
├─────────────────────────┤
│                         │
│   Discover Bali Beyond  │
│   the Ordinary          │  ← H1 centered
│                         │
│   Experience Bali       │  ← Subheading
│   through the eyes of   │
│   locals...             │
│                         │
│   ┌─────────────────┐   │
│   │  EXPLORE TOURS  │   │  ← Primary CTA (full width)
│   └─────────────────┘   │
│                         │
│   ┌─────────────────┐   │
│   │  Contact Us     │   │  ← Secondary CTA (ghost)
│   └─────────────────┘   │
│                         │
│   [Hero Image]          │
│                         │
├─────────────────────────┤
│  🌟 First-Time Visitor?  │
│  [By Interest] [By Type] │  ← Discovery tabs
│  [By Duration] [Budget]  │
├─────────────────────────┤
│  Popular Tours    [All→]│
│ ┌─────────┐             │
│ │ [Img]   │             │  ← 1-col grid
│ │ Title   │             │
│ │ Contact for pricing   │
│ └─────────┘             │
│        ↓ scroll         │
├─────────────────────────┤
│ 🏠 🔍 💔 🗺️ 👤        │  ← Bottom Nav (5 tabs, 3 disabled)
│ Disc  Expl  Saved Trip Prof │
└─────────────────────────┘
```

#### Mobile (≤768px)
```
┌─────────────────────────┐
│ BaliGO    🔍 WHERE...   │  ← Collapsed Search Pill
├─────────────────────────┤
│                         │
│   Discover Bali Beyond  │
│   the Ordinary          │  ← H1 centered
│                         │
│   Experience Bali       │  ← Subheading
│   through the eyes of   │
│   locals...             │
│                         │
│   ┌─────────────────┐   │
│   │  EXPLORE TOURS  │   │  ← Primary CTA (full width)
│   └─────────────────┘   │
│                         │
│   ┌─────────────────┐   │
│   │  Contact Us     │   │  ← Secondary CTA (ghost)
│   └─────────────────┘   │
│                         │
│   [Hero Image]          │
│                         │
├─────────────────────────┤
│  Popular Tours    [All→]│
│ ┌─────────┐             │
│ │ [Img]   │             │  ← 1-col grid
│ │ Title   │             │
│ │ Contact for pricing   │
│ └─────────┘             │
│        ↓ scroll         │
├─────────────────────────┤
│ 🏠 🔍 💔 🗺️ 👤        │  ← Bottom Nav (5 tabs, 3 disabled)
│ Disc  Expl  Saved Trip Prof │
└─────────────────────────┘
```

---

### 2. Explore / Catalogue Page (`/tours`)

#### Desktop
```
┌─────────────────────────────────────────────────────────────┐
│ BaliGO    WHERE  WHEN  WHAT  WHO      Tours  About  Contact │
├─────────────────────────────────────────────────────────────┤
│  Tours                                      [View All →]    │
│  Discover authentic Bali experiences                      │
├─────────────────────────────────────────────────────────────┤
│ [All] [Tours] [Experiences] [Activities] [Culinary] [▼]    │
│ [Sort: Price ▼]                                            │
├─────────────────────────────────────────────────────────────┤
│ ┌─────────┐  ┌─────────┐  ┌─────────┐                       │
│ │ [Img]   │  │ [Img]   │  │ [Img]   │  ← 3-col grid        │
│ │ Title   │  │ Title   │  │ Title   │                       │
│ │ Location│  │ Location│  │ Location│                       │
│ │ 4 hrs   │  │ 6 hrs   │  │ 3 hrs   │                       │
│ │ Contact │  │ Contact │  │ Contact │                       │
│ │ pricing │  │ pricing │  │ pricing │                       │
│ └─────────┘  └─────────┘  └─────────┘                       │
│        [Load More →]                                        │
├─────────────────────────────────────────────────────────────┤
│ 🏠 🔍 💔 🗺️ 👤                                          │
└─────────────────────────────────────────────────────────────┘
```

#### Mobile
```
┌─────────────────────┐
│ BaliGO    🔍 WHERE..│
├─────────────────────┤
│ Tours          [All▼]│
│ [All] [Tours] [Exp] │  ← Horizontal scroll chips
│ [Cul] [Craft] [Nat] │
│ [Retr] [Mob] [Hosp] │
│ [Sort: Price ▼]     │
├─────────────────────┤
│ ┌─────────────────┐ │
│ │ [Img]           │ │  ← 1-col grid
│ │ Title           │ │
│ │ Location  4 hrs │ │
│ │ Contact pricing │ │
│ └─────────────────┘ │
│        ↓ scroll     │
├─────────────────────┤
│ 🏠 🔍 💔 🗺️ 👤    │
└─────────────────────┘
```

---

### 3. Product Detail Page (`/tours/[slug]`)

#### Desktop (Two-Column, Right Sticky) — CTA Hierarchy Revised
```
┌────────-----------------┐  ┌────────-----------------┐   │
│ ┌────────-----------------┐  ┌────────-----------------┐   │
│ │ [Full-width Hero Image]      │  │  📍 Ubud, Bali       │
│ │                              │  │  👥 2-8 people       │
│ │  [Overlay: Tour Title]       │  │  🏋︁ Moderate        │
│ │        [Location Badge]      │  │  💰 Contact for pricing│
│ └────────-------------------┘  │  ┌────────-----------------┐   │
│                                   │  │ CONTACT FOR      │   │  ← PRIMARY ACTION
│  Description                      │  │ INQUIRY          │   │  ← Primary CTA
• Bullet 1                        │  ┌────────-----------------┐   │
• Bullet 2                        │  │ BOOK THIS TOUR │   │  ← Disabled, secondary
                                   │  (Coming soon)        │
Includes / Excludes               │  Related Tours        │
• Includes: item 1, item 2        │  ┌─────┐ ┌─────┐     │
```

#### Mobile (Stacked) — CTA Hierarchy Revised
```
┌─────────────────────┐
│ BaliGO    🔍 WHERE..│
├─────────────────────┤
│ [Hero Image]        │
│  Tour Title         │
│  📍 Location        │
├─────────────────────┤
│ Description         │
│ Rich text...        │
├─────────────────────┤
│ Highlights          │
│ • Bullet 1          │
│ • Bullet 2          │
├─────────────────────┤
│ Includes / Excludes │
├─────────────────────┤
│ Key Facts           │
│ 📍 Location  👥 2-8 │
│ 🏋️ Moderate  💰 $  │
├─────────────────────┤
│ ┌─────────────────┐ │
│ │ CONTACT FOR     │ │  ← PRIMARY ACTION
│ │ INQUIRY         │ │  ← Primary CTA
│ └─────────────────┘ │
├─────────────────────┤
│ ┌─────────────────┐ │
│ │ BOOK THIS TOUR  │ │  ← Disabled, muted, "Coming soon"
│ └─────────────────┘ │
├─────────────────────┤
│ Related Tours       │
│ [Img] [Img] [Img]   │  ← Horizontal scroll
├─────────────────────┤
│ 🏠 🔍 💔 🗺️ 👤    │
└─────────────────────┘
```

#### CTA Hierarchy Rationale (Revised)
| CTA | Priority | Visual Treatment | Rationale |
|-----|----------|------------------|-----------|
| **Contact for Inquiry** | **Primary** | Primary button style, prominent | Only actionable conversion path in MVP; leads to inquiry form |
| **Book This Tour** | Disabled (Secondary) | Muted, `aria-disabled`, tooltip "Coming soon" | Per AD-9: booking engine excluded from MVP; AD-12: non-functional controls not represented as completed |
| **Contact for inquiry** (sticky) | Persistent | Sticky on scroll, always visible | Ensures inquiry path always accessible |

> **Key UX Principle:** Inquiry is the ONLY actionable conversion path in MVP. Booking is visibly disabled with clear "Coming soon" messaging to avoid confusion.

---

### 4. Contact / Inquiry Page (`/contact`)

```
┌─────────────────────────────────────────────────────────────┐
│ BaliGO    WHERE WHEN WHAT WHO      Tours About Contact       │
├─────────────────────────────────────────────────────────────┤
│ Contact Us                                                    │
│ Get in touch — we'd love to hear from you.                   │
├─────────────────────────────────────────────────────────────┤
│ ┌─────────────────────────────────────────────────────────┐ │
│ │ Name *          [________________________]              │ │
│ │ Email *         [________________________]              │ │
│ │ Subject *       [Inquiry: Tour Name ▼]                 │ │
│ │ Message *       [________________________]              │ │
│ │                            [________________________]   │
│ │                            [________________________]   │
│ │                                                         │ │
│ │ [SEND INQUIRY]                                          │ │
│ └─────────────────────────────────────────────────────────┘ │
├─────────────────────────────────────────────────────────────┤
│ Contact Information                                        │
│ 📍 Jl. Raya Ubud No. 123, Ubud, Bali 80571, Indonesia      │
│ 📧 hello@baligo.tours                                       │
│ 📱 +62 812-3456-7890 (WhatsApp)                            │
├─────────────────────────────────────────────────────────────┤
│ 🏠 🔍 💔 🗺️ 👤                                          │
└─────────────────────────────────────────────────────────────┘
```

---

## 4. Component Library — Visual Reference

### Buttons
| Variant | Default | Hover | Focus | Disabled |
|---------|---------|-------|-------|----------|
| **Primary** | ![#0F766E](#0F766E) bg, white text | `#115E59` | 2px ring `#0F766E` | 50% opacity, not-allowed |
| **Secondary** | Transparent, `#0F766E` border | `#CCFBF1` bg | 2px ring | 50% opacity |
| **Ghost** | Transparent, no border | `var(--color-surface)` bg | 2px ring | 50% opacity |
| **Disabled** | 50% opacity | — | — | `cursor: not-allowed` |

### Tour Card
```
┌─────────────────────┐
│ [Image 4:3]         │  ← Aspect ratio 4:3, object-cover
├─────────────────────┤
│ 🏷️ Tours            │  ← Category badge (accent color)
│ Ubud Rice Terrace   │  ← h3, truncate 2 lines
│ 📍 Ubud, Bali       │  ← text-sm, secondary
│ 4 hours             │  ← text-sm, secondary
│ Contact for pricing │  ← text-lg, bold, secondary
├─────────────────────┤
│ [VIEW DETAILS]      │  ← Primary button
└─────────────────────┘
```

### Form Input
| State | Visual |
|-------|--------|
| Default | 1px border `#E2E8F0`, radius 6px |
| Focus | 2px ring `#0F766E`, border transparent |
| Error | 2px border `#DC2626`, red text |
| Disabled | 50% opacity, `not-allowed` cursor |

### Bottom Navigation (Mobile)
```
┌─────────────────────────────────────┐
│  🏠 Discover   🔍 Explore   💔 Saved │  ← Active tabs full color
│      🗺️ Trips      👤 Profile       │  ← Disabled: 50% opacity, tooltip
└─────────────────────────────────────┘
Height: 72px (includes safe-area-inset-bottom)
Touch targets: 44x44px minimum
```

### Disabled Tab Treatment (PD-20)
```
Saved (Disabled)
┌─────────────────┐
│ 💔 Saved        │  ← 50% opacity, grayscale icon
└─────────────────┘
  ↓ hover/focus
┌─────────────────────────────┐
│ Coming soon — requires      │  ← Tooltip
│ account                     │
└─────────────────────────────┘
  ↓ click
┌─────────────────────────────┐
│ This feature requires an    │  ← Toast
│ account. Coming soon!       │
└─────────────────────────────┘
```

---

## 5. User Journey: First-Time Visitor Discovery

### Journey: First-Time Visitor → Inquiry

```
STEP 1: Homepage
┌─────────────────────────────────┐
│ Hero: "Discover Bali Beyond..." │
│ Subheading: "Experience Bali..."│
│ [EXPLORE TOURS] [CONTACT US]    │
└──────────────────────────────────┘
         ↓ Click "Explore Tours"
                    │
                    ▼
STEP 2: Tours Listing
┌─────────────────────────────────┐
│ Search Pill: WHERE WHEN WHAT WHO│
│ Filter: [All] [Tours] [Exp]...  │
│ Sort: [Price ▼]                 │
└──────────────────────────────────┘
         ↓ Click "Ubud Rice Terrace"
                    │
                    ▼
STEP 3: Tour Detail
┌─────────────────────────────────┐
│ Hero Image + Title + Location   │
│ Description + Highlights        │
│ Includes / Excludes             │
│ Key Facts (sticky on desktop)   │
│ [BOOK THIS TOUR] (disabled)     │
│ [CONTACT FOR INQUIRY] →         │
└──────────────────────────────────┘
         ↓ Click "Contact for inquiry"
                    ▼
STEP 4: Contact Form (Pre-filled)
┌─────────────────────────────────┐
│ Subject: "Inquiry: Ubud Rice..."│
│ Message: "I'm interested in..." │
│ [SEND INQUIRY] → Toast demo     │
└──────────────────────────────────┘
```

---

## 8. Genuine Sprint 1 Blockers — Status Update

| Blocker | Status | Resolution Required |
|---------|--------|---------------------|
| **GB-01** Brand assets (M7-M11) | **RESOLVED** | Placeholder-driven Sprint 1 authorized. Final assets due before visual approval gate. |
| **GB-02** Hero subheading (M1) | **RESOLVED** | Option A selected: "Experience Bali through the eyes of locals — authentic tours, hidden gems, and meaningful connections curated by people who call this island home." |
| **GB-03** M15 unresolved | **NON-BLOCKING** | M15 documented as "Original definition requires source verification" — no Sprint 1 dependency. Tracked separately. |
| **M12** GitHub org | **Sprint 2 dependency** | Not a Sprint 1 blocker. |

---

## Sprint 2 Readiness Assessment

### Ready for Sprint 2 (Engineering Foundation)

| Prerequisite | Status |
|--------------|--------|
| Sprint 1 deliverables approved | ✅ All 9 deliverables complete |
| Sprint 1 approval gates | ✅ 5/5 gates passed |
| PO decisions D5, D9, PD-20, PD-21 | ✅ Approved |
| Sprint 1 exit criteria | ✅ All gates passed |
| Sprint 1 exit gate | ✅ PASSED |

### Sprint 2 Dependencies (Ready)
| Dependency | Status | Owner |
|------------|--------|-------|
| M12 GitHub org/repo | **Sprint 2 dependency** | PO provides before Sprint 2 |
| D19 Hosting comparison | Sprint 2 spike | Architect/PO |
| Technical decisions (TD-01 to TD-10) | Delegated to Architect | Sprint 2 |

### Remaining Items (Non-Blocking)
| Item | Status | Action |
|------|--------|--------|
| M15 | Unresolved | Track separately, no Sprint 1/2 dependency |
| D19 Hosting comparison | Pending | Sprint 2 spike |
| Visual approval package | **Ready for Owner review** | Pending Owner approval |

---

## Recommended Next Actions

1. **Owner Review Visual Package** — Approve visual direction package (this document)
2. **Owner Confirms Hero Copy** — Confirm Option A for hero subheading (or provide custom)
3. **PO Provides Brand Assets** — Or confirms placeholder-driven Sprint 1 (already authorized)
4. **Owner Approves Visual Package** → Coding begins

---

**Status: SPRINT 1 COMPLETE. SPRINT 2 READY. AWAITING VISUAL APPROVAL GATE.**