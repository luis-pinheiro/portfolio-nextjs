# Feature Specification: Project Guidelines and Rules

**Feature Branch**: `001-project-guidelines`
**Created**: 2026-01-08
**Status**: Draft
**Input**: User description: "Implement rules and guidelines from CLAUDE.md"

## User Scenarios & Testing *(mandatory)*

<!--
  IMPORTANT: User stories should be PRIORITIZED as user journeys ordered by importance.
  Each user story/journey must be INDEPENDENTLY TESTABLE.
-->

### User Story 1 - Developer Setup and Build (Priority: P1)

As a developer, I want to set up and build the project using standard commands so that I can start development quickly and reliably.

**Why this priority**: Essential for any development work.

**Independent Test**: Can be tested by a new developer cloning the repo and running commands.

**Acceptance Scenarios**:

1. **Given** a fresh clone of the repository, **When** I run `npm run dev`, **Then** the development server starts without errors.
2. **Given** a fresh clone of the repository, **When** I run `npm run build`, **Then** the production build completes successfully.
3. **Given** the repository, **When** I run `npm run tcv`, **Then** the Tailwind config viewer launches.

---

### User Story 2 - Creating Standardized Pages (Priority: P1)

As a developer, I want to create new pages using a consistent pattern so that the codebase remains maintainable and the layout is applied correctly.

**Why this priority**: Ensures architectural consistency and prevents technical debt.

**Independent Test**: Create a test page component following the pattern and verify it renders with the layout.

**Acceptance Scenarios**:

1. **Given** a new page component `TestPage`, **When** I assign `TestPage.Layout = AllPagesLayout`, **Then** the page renders with the global navigation and footer.
2. **Given** a page component, **When** I use `useTranslation`, **Then** I can access localized strings from the specified namespace.

---

### User Story 3 - Managing Global State and Theme (Priority: P2)

As a developer, I want the theme and navigation state to be managed globally so that the user experience is consistent across the app.

**Why this priority**: Core UX feature (dark mode, navigation).

**Independent Test**: Toggle dark mode and verify persistence/updates.

**Acceptance Scenarios**:

1. **Given** the application is loaded, **When** I toggle the theme, **Then** the `dark` class is added/removed from the body and `isToggled` state updates.
2. **Given** the application is loaded, **When** I navigate between pages, **Then** the `showNav` state is preserved or updated according to logic.

---

### User Story 4 - Localization Updates (Priority: P1)

As a developer, I want to manage text content via translation files so that the application supports multiple languages without code changes.

**Why this priority**: Critical requirement for multi-language support defined in CLAUDE.md.

**Independent Test**: Edit a translation file and see the update.

**Acceptance Scenarios**:

1. **Given** a requirement to change text, **When** I update `locales/{lang}/{namespace}.json`, **Then** the text updates on the frontend without modifying the component code.
2. **Given** a new page, **When** I add a corresponding namespace in `i18n.json`, **Then** the translations are loaded for that page.

## Requirements *(mandatory)*

<!--
  ACTION REQUIRED: The content in this section represents placeholders.
  Fill them out with the right functional requirements.
-->

### Functional Requirements

- **FR-001**: The project MUST use Next.js 15 with React 18 as the core framework.
- **FR-002**: Styling MUST use TailwindCSS 3.4 with the Nord color theme (nord0-nord15).
- **FR-003**: The project MUST use `next-translate` for i18n with support for English, Portuguese, and Dutch.
- **FR-004**: Forms MUST be integrated using Formspree with axios.
- **FR-005**: All pages MUST follow the `PageName.Layout = AllPagesLayout` pattern.
- **FR-006**: Global state (theme `isToggled`, navigation `showNav`) MUST be managed in `pages/_app.js`.
- **FR-007**: Dark mode MUST be implemented via a class-based toggle adding "dark" to the body.
- **FR-008**: Custom animations (border animations, transitions) MUST be defined in `styles/globals.css`.
- **FR-009**: Text content updates MUST be made in `locales/{lang}/{namespace}.json` files, NOT in component code.

### Key Entities *(include if feature involves data)*

- **Namespace**: Represents a collection of translation strings for a specific page or feature.
- **Locale**: Represents a supported language (en, pt, nl).

## Success Criteria *(mandatory)*

<!--
  ACTION REQUIRED: Define measurable success criteria.
  These must be technology-agnostic and measurable.
-->

### Measurable Outcomes

- **SC-001**: 100% of pages in `pages/` (excluding api/app/document) follow the `PageName.Layout` pattern.
- **SC-002**: Build process (`npm run build`) completes successfully in CI/local environment.
- **SC-003**: Application successfully renders in all 3 supported locales (en, pt, nl) without missing translation errors.
- **SC-004**: Dark mode toggle functions correctly (switches visual theme) in under 100ms.
