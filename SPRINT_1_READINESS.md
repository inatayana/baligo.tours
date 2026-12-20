# Sprint 1 Readiness Plan — BaliGO.tours

## 1. Objectives

**Goal:** Approved product and design specifications ready for engineering implementation (Sprint 2).

**Theme:** Product & Design Readiness — Transform approved decisions into approved specifications.

---

## 2. Scope & Deliverables

| Deliverable | Description | Acceptance Criteria | Owner |
|-------------|-------------|---------------------|-------|
| **Brand Messaging** | Hero copy, tagline, voice, tone | S1-1: AD-1, AD-2, AD-3, AD-4, AD-12 approved | PO + Designer |
| **Nine Categories** | Category definitions, filter chips, descriptions | S1-2: All 9 categories documented | PO + PM |
| **Sitemap** | Page hierarchy matching AD-12 navigation | S1-3: Hierarchy matches AD-12 | IA/Designer |
| **Wireframes** | All 9 pages, mobile/tablet/desktop, AD-12 nav | S1-4: All pages complete with AD-12 nav | Designer |
| **User Journeys** | Search, tour discovery, inquiry flows | S1-5: Key flows documented | UX Designer |
| **Content Strategy** | Content matrix with owners, due dates, status | S1-6: Matrix complete | Content Strategist |
| **Design System** | Colors, typography, components, a11y specs | S1-7: Design system approved | Designer + Architect |
| **AD-12 Nav Spec** | Search Pill, bottom nav, top nav, safe areas, 44px | S1-8: Spec approved | UX Designer |
| **Accessibility Target** | WCAG 2.2 AA confirmed (D16) | S1-9: Target documented | Architect + Designer |

---

## 3. Dependencies

| Dependency | Source | Impact | Mitigation |
|------------|--------|--------|------------|
| **M1** Brand value prop | PO input | Blocks hero copy | Sprint 1 start |
| **M7-M11** Brand assets | PO input | Blocks design system | Sprint 1 start |
| **D5** Font source | **Approved (PO confirmed: System fonts)** | Design system tokens | Sprint 1 start |
| **D9** Price display | **Approved (PO confirmed: "Contact for pricing")** | Affects tour card design | Sprint 1 start |
| **M15** | Unresolved | No direct Sprint 1 impact | Track separately |

---

## 3. Recommended Sequence

### Week 1 (Days 1-2): Brand & Content Foundation
- [ ] PO provides M1 (brand value prop), M7-M11 (brand assets)
- [ ] PO confirms D5=System fonts, D9="Contact for pricing"
- [ ] Content strategist finalizes Content Matrix with owners/dates
- [ ] Designer creates design system tokens (colors, typography, spacing)

### Week 1 (Days 3-4): Sitemap & Wireframes
- [ ] IA/Designer finalize sitemap matching AD-12 navigation
- [ ] Designer creates wireframes for all 9 pages (mobile/tablet/desktop)
- [ ] UX Designer maps user journeys (search, discovery, inquiry)

### Week 1 (Day 5): Design System & Review
- [ ] Designer completes design system (colors, typography, components)
- [ ] UX Designer finalizes AD-12 navigation spec
- [ ] Accessibility target (WCAG 2.2 AA) confirmed
- **Sprint 1 Review:** PO reviews and approves all deliverables

---

## 4. UX and Design Approval Gates

| Gate | Criteria | Authority | Artifacts |
|------|----------|-----------|-----------|
| **Gate 1: Brand & Content** | M1, M7-M11 provided; D5, D9 confirmed | PO | Brand assets, Content Matrix |
| **Gate 2: Sitemap & Navigation** | Sitemap matches AD-12; AD-12 nav spec complete | PO + Architect | Sitemap.md, AD-12 spec |
| **Gate 3: Wireframes & Journeys** | All 9 pages wireframed; 3 user journeys mapped | PO | Wireframes.md, User Journey docs |
| **Gate 4: Design System** | Colors, typography, components, a11y specs approved | PO + Architect | DESIGN_SYSTEM.md |
| **Gate 5: Sprint 1 Exit** | All deliverables approved; content matrix complete | PO | All Sprint 1 artifacts |

---

## 5. Definition of Ready (DoR) — Sprint 1 Tasks

| Task | DoR Criteria |
|------|--------------|
| Brand messaging | M1 provided; AD-1..AD-4 confirmed |
| Nine categories | AD-10 categories defined with descriptions |
| Sitemap | Page hierarchy matches AD-12 navigation |
| Wireframes | All 9 pages, 3 breakpoints, AD-12 nav |
| User journeys | Search, discovery, inquiry flows documented |
| Content strategy | Content Matrix complete with owners/dates |
| Design system | Colors, typography, components, a11y specs |
| AD-12 nav spec | Search Pill, bottom nav, top nav, safe areas, 44px |
| Accessibility target | WCAG 2.2 AA confirmed (D16) |

---

## 6. Definition of Done (DoD) — Sprint 1

| Criterion | Verification |
|-----------|--------------|
| All deliverables approved by PO | PO written approval |
| Cross-references consistent | Traceability matrix validated |
| AD-1..AD-12, D16..D18 reflected | Cross-doc audit |
| No unauthorized scope | Scope check against AD-9 |
| Traceability matrix updated | PRD-PPS-AC traceability complete |
| Content Matrix complete | Owners, due dates, status for all pages |
| Design system approved | DESIGN_SYSTEM.md approved by PO |
| AD-12 nav spec approved | Search Pill, bottom nav, top nav, safe areas, 44px |

---

## 7. Test and Review Requirements

| Review Type | When | Participants | Artifacts |
|-------------|------|--------------|-----------|
| **Design Review** | Day 4 | PO, Designer, Architect, PM | Wireframes, Design System |
| **UX Review** | Day 4 | PO, UX Designer, Architect | Wireframes, User Journeys, AD-12 Spec |
| **Accessibility Review** | Day 5 | Architect, Designer | Design System, WCAG 2.2 AA checklist |
| **Content Review** | Day 3 | PO, Content Strategist | Content Matrix |
| **Sprint 1 Review** | Day 5 | PO, Architect, Designer, PM | All Sprint 1 deliverables |

---

## 8. PO Decisions Required (Before Sprint 1)

| Decision | Options | Recommendation | Deadline | Status |
|----------|---------|----------------|----------|--------|
| **M7-M11** Brand assets | Provide assets / Authorize placeholders | Authorize placeholder-driven Sprint 1 | Before Sprint 1 start | Pending |
| **D5** Font source | System fonts / Google Fonts | **System fonts (Approved)** | Sprint 1 start | **Approved** |
| **D9** Price display | Show price / "Contact for pricing" | **"Contact for pricing" (Approved)** | Sprint 1 start | **Approved** |
| **M1** Brand value prop | Provide hero subheading | Provide at Sprint 1 start | Sprint 1 start | Pending |
| **M15** Resolution | Provide source / Close as N/A / Assign owner | Close as N/A | Before sign-off | Unresolved |

---

## 9. Items Delegated to Architect

| Decision | Default | Sprint |
|----------|---------|--------|
| Package Manager | npm | Sprint 2 |
| Linter/Formatter | ESLint + Prettier | Sprint 2 |
| Pre-commit Hooks | Husky + lint-staged | Sprint 2 |
| Font Source | System fonts (Sprint 0) | Sprint 1 |
| Dark Mode | Deferred (post-MVP) | — |
| Blog Section | Deferred (post-MVP) | — |
| Contact Form Endpoint | Placeholder (Sprint 0) | Sprint 5+ |
| Price Display | "Contact for pricing" | Sprint 1 |
| PWA Implementation | Workbox GenerateSW | Sprint 4 |
| CSP Strategy | Strict via `_headers` | Sprint 4 |
| Caching Strategy | Cache First (static), Network First (HTML) | Sprint 4 |
| Tailwind Version | v4 (CSS-first) | Sprint 2 |
| Astro Version | Pin latest stable at Sprint 2 | Sprint 2 |
| React Hydration | `client:visible`/`client:load`/`client:idle` | Sprint 2 |
| Image Optimization | Astro `<Image />` + Sharp | Sprint 2 |
| MDX vs Markdown | Markdown + frontmatter | Sprint 2 |
| Filter Chips | Single-select | Sprint 4 |
| Price Sorting | "Contact" = Infinity (last) | Sprint 4 |
| Saved/Trips/Profile Visual | Muted, `aria-disabled`, tooltip | Sprint 3 |
| Search Pill Mobile | Collapsed, expand-on-tap | Sprint 3 |
| PWA Update Handling | `skipWaiting`, toast notification | Sprint 4 |
| PWA iOS Safari | Accept limitations, progressive enhancement | Sprint 4 |

---

## 10. Items Safely Deferred

| Item | Target | Reason |
|------|--------|--------|
| D19 Hosting (Pages vs Workers) | Sprint 2 spike | D19 PENDING REVIEW |
| D11 CSP, D12 Caching, D13 SEO, D14 Sitemap, D15 A11y tooling | Sprint 4/5 | Build-time |
| Dark Mode (D6), Blog (D7) | Post-MVP | Not in AD-12/AD-10 |
| CMS Migration | Post-MVP | Not approved |
| Multi-language (A6) | Post-MVP | Not in scope |
| Analytics (A9) | Post-MVP | Not in scope |
| M13, M14 (Legal, Trademark) | Pre-launch | Compliance, not dev |
| M15 | Unresolved | Keep unresolved |

---

## 11. Remaining Risks & Deferred Dependencies

| Risk | Impact | Likelihood | Mitigation |
|------|--------|------------|------------|
| Brand assets delayed (M7-M11) | High | High | Placeholder-driven Sprint 1; assets due Sprint 1 end |
| Content delays (M2-M6) | High | High | Content matrix tracks owners/dates; placeholders enable UI dev |
| M15 unresolved | Medium | Low | Flag for PO investigation; no dev blocker |
| Design changes mid-sprint | Medium | Medium | Design system locked after Sprint 1 approval |
| D19 hosting decision | Low | Low | Early spike in Sprint 2 |

---

## 12. Final Recommendation

### **CONDITIONAL READY FOR SPRINT 1**

**Sprint 1 can begin immediately upon:**
1. PO provides brand assets (M7-M11) OR authorizes placeholder-driven Sprint 1
2. PO confirms D5=System fonts, D9="Contact for pricing"
3. PO resolves M15 (close as N/A or assign investigator)
4. PO provides written Sprint 0 sign-off

**M12 (GitHub org) is a Sprint 2 dependency — NOT a Sprint 1 blocker.**

**M15 remains unresolved** — PO must resolve or formally close before Sprint 0 sign-off.

**All other decisions delegated to Architect or deferred to later sprints.**

---

**STOP — Awaiting Product Owner authorization to proceed to Sprint 1 execution.**