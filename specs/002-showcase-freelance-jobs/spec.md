# Feature Specification: Showcase Freelance Jobs

**Feature Branch**: `002-showcase-freelance-jobs`  
**Created**: 2026-01-08  
**Status**: Draft  
**Input**: User description: "update and optimize this portfolio to showcase and captivating freelance jobs"

## User Scenarios & Testing *(mandatory)*

### User Story 1 - View Service Offerings (Priority: P1)

As a potential client (business owner/agency), I want to see a clear, attractive breakdown of freelance services (e.g., Shopify, Headless Commerce) so that I can quickly determine if the developer offers what I need.

**Why this priority**: Clients hire for specific skills. If they can't find the "Services" list immediately, they bounce.

**Independent Test**: Verify that a "Services" section exists and clearly lists the core offerings defined in the user's intro (Shopify, Next.js, Headless).

**Acceptance Scenarios**:

1. **Given** a visitor on the homepage, **When** they scroll or navigate, **Then** they see a distinct "Services" section.
2. **Given** the Services section, **When** the user hovers over a service card, **Then** a "captivating" micro-interaction (e.g., scale/shadow/glow) occurs to engage them.

---

### User Story 2 - Filter Client Work (Priority: P1)

As a potential client, I want to distinguish between "Real Client Work" and "Personal Projects" in the portfolio so that I can validate professional experience.

**Why this priority**: Paid work carries more weight than tutorials. Mixed content dilutes trust if not clearly labeled.

**Independent Test**: Verify the Portfolio section allows filtering or clearly tagging items as "Client Work".

**Acceptance Scenarios**:

1. **Given** the portfolio page, **When** the user looks at the project list, **Then** "Client Work" projects are visually distinct or filtered.
2. **Given** a client project, **When** clicked, **Then** it shows a detailed view highlighting the business value/outcome.

---

### User Story 3 - Hire Inquiry Flow (Priority: P1)

As a convinced client, I want an obvious and streamlined way to inquire about a project so that I can start the hiring process.

**Why this priority**: Conversion is the goal. A generic contact form is less effective than a "Hire Me" flow.

**Independent Test**: Verify "Hire Me" buttons lead to a context-aware contact form (e.g., pre-selecting a subject or asking for project details).

**Acceptance Scenarios**:

1. **Given** the main navigation, **When** the user clicks "Hire Me", **Then** they are taken directly to the contact/hiring form.

### Edge Cases

- **No Client Projects**: If no projects are tagged as "freelance" or "client", the "Client Work" filter/badge logic should gracefully degrade (e.g., hide the filter, or show zero results with a "Coming Soon" message).
- **Form Submission Failure**: If the contact form API fails, the user MUST see a friendly error message ("Unable to send message, please email directly") with the email address exposed.
- **Mobile View**: On small screens, the "Hire Me" button in the nav might be collapsed into a hamburger menu. It MUST remain accessible.


## Requirements *(mandatory)*

### Functional Requirements

- **FR-001**: System MUST display a "Services" section on the Home page (or dedicated page).
- **FR-002**: System MUST render at least 3 core services: "Shopify Development", "Headless Commerce", "WordPress/Custom Solutions".
- **FR-003**: System MUST allow projects in the Portfolio to be categorized (e.g., `category: 'freelance' | 'personal'`).
- **FR-004**: System MUST display a visual indicator (tag or badge) for "Freelance/Client" projects.
- **FR-005**: Global Navigation MUST include a primary Call-to-Action (CTA) button labeled "Hire Me" (or significantly differentiated "Contact").
- **FR-006**: Contact form MUST allow selecting a "Service Interest" from a dropdown/selector.
- **FR-007**: UI elements (cards, buttons) MUST implement hover state animations to satisfy the "captivating" requirement.

### Key Entities

- **Project**: Update to include field `type`: 'freelance' | 'personal' (or similar tag).
- **Service**: New display entity (title, description, icon, slug).

## Success Criteria *(mandatory)*

### Measurable Outcomes

- **SC-001**: "Services" section is visible within the top 50% of the homepage scroll depth (or linked in top nav).
- **SC-002**: Portfolio page displays at least 1 project tagged as "Client/Freelance" (if data exists) with a distinct badge.
- **SC-003**: Contact form includes "Project Type" selection and successfully submits.
- **SC-004**: All Service cards demonstrate < 200ms latency on hover animations (visual performance).

## Assumptions

- The user has existing project data that can be tagged/updated.
- "Captivating" is interpreted as "modern UI with smooth animations and high-quality styling".
- We are building on the existing Next.js + Tailwind stack.
