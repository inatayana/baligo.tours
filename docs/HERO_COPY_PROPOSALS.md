# Hero Copy Proposals — BaliGO.tours

> Sprint 1 deliverable for GB-02. Principal Architect proposals for Owner review.
> AD-3 Tagline "Discover Bali Beyond the Ordinary" is APPROVED and fixed.

---

## 1. Current Approved Elements (Fixed)

| Element | Value | Status |
|---------|-------|--------|
| **Tagline (AD-3)** | Discover Bali Beyond the Ordinary | ✅ **APPROVED (AD-3)** |
| **Brand** | BaliGO | ✅ **APPROVED (AD-1)** |
| **Descriptor** | Destination & Hospitality | ✅ **APPROVED (AD-2)** |
| **Domain** | baligo.tours | ✅ **APPROVED (AD-4)** |

---

## 2. Hero Copy Proposals (M1 - Brand Value Proposition / Hero Subheading)

### Option A: Authentic & Invitational (Recommended)
> **Discover Bali Beyond the Ordinary**
> *Experience Bali through the eyes of locals — authentic tours, hidden gems, and meaningful connections curated by people who call this island home.*

**Why:** Leads with trust signal ("locals"), emphasizes authenticity (core brand value), hints at exclusivity ("hidden gems") and human connection.

---

### Option B: Aspirational & Inspiring
> **Discover Bali Beyond the Ordinary**
> *Go beyond the postcard. Discover secret waterfalls, family-run warungs, ancient ceremonies, and the Bali most visitors never see.*

**Why:** Emotional hook ("beyond the postcard"), specific imagery ("waterfalls, warungs, ceremonies"), appeals to FOMO ("most visitors never see").

---

### Option C: Practical & Benefit-Led
> **Discover Bali Beyond the Ordinary**
> *Curated tours by local experts. No tourist traps. Real experiences, fair prices, and the freedom to explore Bali your way.*

**Why:** Addresses pain points (tourist traps, pricing), emphasizes curation ("experts"), autonomy ("your way").

---

### Option D: Emotional & Transformational
> **Discover Bali Beyond the Ordinary**
> *Come as a tourist. Leave as a friend of Bali. Authentic experiences that connect you with the island's soul, people, and spirit.*

**Why:** Transformational promise ("tourist → friend"), emotional resonance ("soul, people, spirit"), strong brand positioning.

---

### Option E: Concise & Punchy (Mobile-Optimized)
> **Discover Bali Beyond the Ordinary**
> *Authentic tours by locals. No tourist traps. Book with confidence.*

**Why:** Maximum clarity for mobile, three strong claims in one line, mobile-first.

---

## 3. CTA Copy Proposals

### Primary CTA (Hero)
| Option | Text | Rationale |
|--------|------|-----------|
| **A** | **Explore Tours** | Clear, action-oriented, standard |
| **B** | **Discover Experiences** | Aligns with "Experiences" category, more evocative |
| **C** | **Start Your Journey** | Emotional, journey metaphor |
| **D** | **Find Your Bali** | Personal, ownership |

**Recommendation:** **Option A — "Explore Tours"** (clear, tested pattern, matches "Explore" bottom nav tab)

---

### Secondary CTA (Hero)
| Option | Text | Rationale |
|--------|------|-----------|
| **A** | **Contact Us** | Standard, clear |
| **B** | **Plan Your Trip** | Aspirational, future-oriented |
| **C** | **Get Inspired** | Softer, inspiration-focused |

**Recommendation:** **Option A — "Contact Us"** (clear, functional, matches Contact page)

---

## 4. Recommended Hero Composition (Mobile & Desktop)

### Mobile (≤768px)
```
┌─────────────────────────────────────┐
│ BaliGO          🔍 WHERE • WHEN...  │ ← Header (collapsed search)
├─────────────────────────────────────┤
│                                     │
│   Discover Bali Beyond the Ordinary │  ← H1 (AD-3 tagline)
│                                     │
│   [Hero Subheading - TBD]           │  ← M1: Hero Subheading (M1)
│                                     │
│   ┌─────────────────────────────┐   │
│   │      EXPLORE TOURS          │   │  ← Primary CTA
│   └─────────────────────────────┘   │
│                                     │
│   ┌─────────────────────────────┐   │
│   │      Contact Us             │   │  ← Secondary CTA (ghost)
│   └─────────────────────────────┘   │
│                                     │
│   [Hero Image Placeholder]          │
│                                     │
└─────────────────────────────────────┘
```

### Desktop (>1024px)
```
┌─────────────────────────────────────────────────────────────┐
│ BaliGO    WHERE  WHEN  WHAT  WHO      Tours  About  Contact │
├─────────────────────────────────────────────────────────────┤
│                                                             │
│            Discover Bali Beyond the Ordinary                │  ← H1
│                                                             │
│        [Hero Subheading - TBD - 1-2 sentences]             │  ← M1
│                                                             │
│   ┌──────────────┐     ┌──────────────┐                    │
│   │ EXPLORE TOURS│     │  CONTACT US  │                    │
│   └──────────────┘     └──────────────┘                    │
│                                                             │
│         [Hero Image Placeholder - 16:9]                     │
│                                                             │
└─────────────────────────────────────────────────────────────┘
```

---

## 5. CTA Copy Final Recommendations

| CTA | Text | State | Notes |
|-----|------|-------|-------|
| **Primary (Hero)** | **Explore Tours** | Primary, filled | Routes to `/tours` |
| **Secondary (Hero)** | **Contact Us** | Ghost/Outline | Routes to `/contact` |
| **Tour Detail Primary** | Book This Tour | **Disabled** | Muted, `aria-disabled`, tooltip |
| **Tour Detail Secondary** | **Contact for inquiry** | Primary | Pre-fills contact form |
| **Bottom Nav - Discover** | **Discover** | Active | Home |
| **Bottom Nav - Explore** | **Explore** | Active | `/tours` |
| **Bottom Nav - Saved** | **Saved** | **Disabled** | PD-20: muted, tooltip |
| **Bottom Nav - Trips** | **Trips** | **Disabled** | PD-20: muted, tooltip |
| **Bottom Nav - Profile** | **Profile** | **Disabled** | PD-20: muted, tooltip |

---

## 6. Approval Request

**PO Decision Required:**

| Item | Options | Recommendation |
|------|---------|----------------|
| **Hero Subheading (M1)** | Option A / B / C / D / E / Custom | **Option A** (Authentic & Invitational) |
| **Primary CTA** | Explore Tours / Discover Experiences / Start Your Journey | **Explore Tours** |
| **Secondary CTA** | Contact Us / Plan Your Trip / Get Inspired | **Contact Us** |

**Owner Action:** Select preferred option or provide custom copy. Architect will implement approved copy in wireframes and design system.

---

**Status:** Ready for PO review (GB-02)
**Dependency:** Required at Sprint 1 start (Day 1-2)
**Traceability:** PRD M1 → WIREFRAMES §2 → ACCEPTANCE_CRITERIA S1-1