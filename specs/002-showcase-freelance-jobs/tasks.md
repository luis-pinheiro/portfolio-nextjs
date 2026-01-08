---
description: "Tasks for Feature 002: Showcase Freelance Jobs"
---

# Tasks: Showcase Freelance Jobs

**Input**: Design documents from `specs/002-showcase-freelance-jobs/`
**Prerequisites**: plan.md, spec.md

## Phase 1: Setup (Shared Infrastructure)

**Purpose**: Project initialization and basic structure verification.

- [x] T001 Verify project structure and ensuring dependencies (Next.js, Tailwind) are ready in `package.json`

## Phase 2: Foundational (Blocking Prerequisites)

**Purpose**: Core infrastructure updates required for all stories.

- [x] T002 Update translation files (en/pt) to include new keys for "Services" and "Project Type" in `locales/en/common.json` and `locales/pt/common.json`
- [x] T003 [P] Verify reusable UI components (Buttons, Inputs) are available in `components/` for new sections

## Phase 3: User Story 1 - View Service Offerings (Priority: P1)

**Goal**: clear, attractive breakdown of freelance services on the homepage.

**Independent Test**: Verify "Services" section exists on Homepage and lists Core Offerings (Shopify, Headless).

### Implementation for User Story 1

- [x] T004 [P] [US1] Create ServiceCard component in `components/ServiceCard.js`
- [x] T005 [US1] Implement ServicesSection component in `components/ServicesSection.js`
- [x] T006 [US1] Integrate ServicesSection into Homepage in `pages/index.js`
- [x] T007 [US1] Add "Services" link to Navigation in `components/CardHeader.js` (or relevant header component)
- [x] T008 [US1] Add hover animations to ServiceCard in `components/ServiceCard.js`

**Checkpoint**: Homepage now displays Services section.

## Phase 4: User Story 2 - Filter Client Work (Priority: P1)

**Goal**: Distinguish between "Real Client Work" and "Personal Projects".

**Independent Test**: Verify Portfolio page filters or tags Client Work distinctly.

### Implementation for User Story 2

- [x] T009 [P] [US2] Update Project/Work Card component to support 'type' prop (freelance vs personal) in `components/CardWork2.js`
- [x] T010 [US2] Update Portfolio/Work page to implement filtering logic in `pages/work.js`
- [x] T011 [US2] Ensure "Client Work" is visually distinct (badge/tag) in `components/CardWork2.js`

**Checkpoint**: Portfolio page allows distinguishing client work.

## Phase 5: User Story 3 - Hire Inquiry Flow (Priority: P1)

**Goal**: Streamlined way to inquire about a project.

**Independent Test**: "Hire Me" button leads to context-aware contact form.

### Implementation for User Story 3

- [x] T012 [P] [US3] Update ContactForm component to include "Service Interest" dropdown in `components/ContactForm.js`
- [x] T013 [US3] Update Navbar "Hire Me" button/link to point to Contact page in `components/CardHeader.js` (or header)
- [x] T014 [US3] Verify Contact API handles new form fields in `pages/api/contact.js` (or relevant handler)

**Checkpoint**: Contact flow supports service selection.

## Phase 6: Polish & Cross-Cutting Concerns

**Purpose**: Improvements and final checks.

- [x] T015 Check mobile responsiveness for Services section
- [x] T016 Verify hover animations performance (< 200ms)
- [x] T017 Accessibility check (ARIA labels)

## Dependencies & Execution Order

- **Foundational** (Phase 2) blocks all User Stories.
- **US1, US2, US3** can technically run in parallel after Phase 2, but US3 (Inquiry) benefits from US1 (Services) being defined.
