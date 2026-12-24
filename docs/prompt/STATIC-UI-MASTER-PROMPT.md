# Project: Khmer Wedding — Premium Digital Wedding Invitation Platform

Act as a **Senior UI/UX Designer and Senior Frontend Engineer**. Your task is to build a premium, modern, production-quality static frontend for a Cambodian Digital Wedding Invitation SaaS platform.

## 1. Project Objective

Build a beautiful platform that allows Cambodian couples to create, customize, preview, and share digital wedding invitations.

The platform should support:

- Khmer and English languages.
- Luxury, Khmer Traditional, and Modern Minimalist wedding styles.
- A responsive experience across desktop, tablet, and mobile.
- A premium visual identity suitable for the Cambodian wedding market.

**IMPORTANT: This phase is STATIC UI ONLY.**

Do not implement:

- Backend APIs.
- Database integration.
- Real authentication.
- Payment systems.
- Real RSVP submission.
- Real file uploads.
- Spring Boot integration.

Use realistic mock data and local frontend state where needed.

## 2. Technology Stack

Use the following technologies:

- Vue 3
- TypeScript
- Vite
- Composition API
- `<script setup lang="ts">`
- Vue Router
- Pinia (only where useful for frontend state)
- Tailwind CSS
- Lucide icons
- Reusable Vue components

First inspect the existing repository, package.json, folder structure, and installed dependencies.

Do not unnecessarily recreate or destroy an existing project. Reuse compatible dependencies and preserve existing working code.

## 3. Design Direction

Create a premium visual experience inspired by high-end wedding editorial design and modern SaaS platforms.

### Color Palette

- Espresso: #29201C
- Champagne: #B18B5E
- Ivory: #F8F4EC
- Sand: #E8DCCE
- Muted Rose: #9B7771
- White: #FFFFFF
- Sage: #777C68
- Khmer Red: #802D32

### Typography

- English Headings: Playfair Display
- English Body: DM Sans
- Khmer: Noto Serif Khmer / Noto Sans Khmer

### Design Principles

- Elegant and minimal.
- Strong visual hierarchy.
- Generous whitespace.
- Beautiful typography.
- Soft shadows and subtle borders.
- Premium cards and buttons.
- Smooth hover and transition effects.
- Consistent spacing and border radius.
- Responsive layouts.
- Avoid generic dashboard templates.
- Avoid excessive gradients and unnecessary animations.

The design should feel like a real premium SaaS product, not a student demo.

## 4. Required Pages

Build the following pages with complete static UI.

### A. Public Landing Page — `/`

Sections:

1. Premium navigation bar.
2. Hero section with an elegant wedding invitation preview.
3. Main headline and CTA buttons.
4. How It Works section.
5. Wedding invitation template showcase.
6. Features section.
7. Khmer and English language support section.
8. Why Choose Khmer Wedding section.
9. Testimonials using mock data.
10. Pricing preview (UI only).
11. FAQ section.
12. Premium footer.

### B. Template Gallery — `/templates`

Features:

- Template cards with large preview images.
- Category filters:
  - All Templates
  - Luxury
  - Khmer Traditional
  - Modern Minimalist
- Search input.
- Template preview button.
- Use realistic mock templates.

### C. Template Preview — `/templates/:slug`

Features:

- Large wedding invitation preview.
- Template information.
- Desktop/mobile preview toggle.
- Select Template CTA.
- Related templates section.

### D. Authentication UI

Create static pages:

- `/login`
- `/register`
- `/forgot-password`

Use polished forms and realistic validation UI. No real authentication.

### E. Dashboard — `/dashboard`

Create a premium dashboard layout.

Include:

- Sidebar navigation.
- Top navigation.
- Welcome section.
- Wedding statistics.
- My Wedding Invitations.
- Recent activity.
- Quick action cards.
- Create New Wedding button.

Use mock data.

### F. My Weddings — `/dashboard/weddings`

Features:

- Wedding invitation cards.
- Draft / Published status badges.
- Search and filter.
- Create wedding button.
- Edit and preview actions.

### G. Wedding Editor — `/dashboard/weddings/:id/editor`

This is one of the most important pages.

Create a beautiful visual editor with three main areas:

**Left Sidebar**

- General Information
- Couple Information
- Wedding Events
- Venue & Location
- Photo Gallery
- Theme & Colors
- Typography
- RSVP Settings

**Center**

- Live wedding invitation preview.
- Desktop and mobile preview modes.
- Preview should update when editor inputs change.

**Right Sidebar**

- Editable form controls.
- Theme selection.
- Color picker UI.
- Font selection UI.
- Content inputs.

Use local frontend state and mock data to simulate live editing.

No backend saving is required.

### H. Public Wedding Invitation — `/w/:slug`

Build an elegant, complete public wedding invitation experience.

Sections:

1. Hero with couple names.
2. Wedding announcement.
3. Couple introduction.
4. Wedding countdown.
5. Event schedule.
6. Wedding venue and map preview.
7. Photo gallery.
8. Wedding wishes.
9. RSVP form UI.
10. Footer.

Make the invitation feel like a real digital wedding website.

Include Khmer and English content examples.

### I. Guest Management — `/dashboard/weddings/:id/guests`

Features:

- Guest table.
- Guest name.
- Phone number.
- Invitation status.
- RSVP status.
- Search and filters.
- Add guest modal.
- Guest details modal.
- Export CSV button (UI only).

### J. Settings — `/dashboard/settings`

Include:

- Profile settings.
- Language preferences.
- Notification preferences.
- Account settings.

## 5. Wedding Templates

Create at least three visually distinct templates.

### Template 1: Luxury Champagne

- Ivory background.
- Champagne gold accents.
- Elegant serif typography.
- Premium floral decorations.
- Minimal and sophisticated.

### Template 2: Khmer Traditional

- Khmer-inspired decorative patterns.
- Khmer Red and gold colors.
- Traditional Cambodian wedding aesthetic.
- Khmer typography.
- Elegant cultural details.

### Template 3: Modern Minimalist

- Clean white and neutral colors.
- Modern typography.
- Minimal decorations.
- Contemporary editorial layout.

Each template must have its own distinct visual identity.

Do not simply reuse the same layout with different colors.

## 6. Reusable Components

Create reusable components such as:

- AppNavbar
- AppFooter
- DashboardSidebar
- DashboardHeader
- WeddingCard
- TemplateCard
- StatusBadge
- StatCard
- SearchInput
- LanguageSwitcher
- Modal
- FormInput
- FormSelect
- PrimaryButton
- SecondaryButton
- EmptyState
- LoadingState
- InvitationPreview

Keep components reusable and maintainable.

## 7. Suggested Folder Structure

Organize the application using a feature-based structure.

Example:

src/  
├── assets/  
├── components/  
│ ├── common/  
│ ├── layout/  
│ ├── wedding/  
│ └── templates/  
├── layouts/  
├── pages/  
│ ├── landing/  
│ ├── auth/  
│ ├── dashboard/  
│ ├── templates/  
│ └── invitation/  
├── router/  
├── stores/  
├── data/  
│ ├── mock/  
│ └── templates/  
├── composables/  
├── types/  
├── utils/  
├── styles/  
└── App.vue

Adjust the structure when necessary, but maintain clear separation of responsibilities.

## 8. Interaction Requirements

Although this is a static UI phase, the application must feel interactive.

Implement:

- Navigation between pages.
- Mobile responsive navigation.
- Language switching UI.
- Template category filtering.
- Search functionality using mock data.
- Modal open/close interactions.
- Dashboard sidebar navigation.
- Editor form interactions.
- Live preview updates.
- Desktop/mobile preview toggle.
- FAQ accordion.
- Countdown using a sample wedding date.
- RSVP form validation UI without submitting to a backend.

All interactions should work locally in the browser.

## 9. Image and Asset Guidelines

Use high-quality wedding-related images.

Prioritize:

- Cambodian wedding photography.
- Elegant floral arrangements.
- Wedding invitation mockups.
- Wedding venue photography.
- Couple photography.

Use appropriate image assets and ensure the visual result is cohesive.

Avoid broken image URLs and generic placeholder blocks.

## 10. Development Workflow

Follow these steps in order:

**Phase 1 — Repository Inspection**

- Inspect existing project files.
- Understand current dependencies.
- Identify existing components and styles.
- Report the current project structure.

**Phase 2 — Foundation**

- Configure global styles.
- Set up typography and color tokens.
- Configure Vue Router.
- Create reusable components.
- Create application layouts.

**Phase 3 — Public Website**

- Build the landing page.
- Build template gallery.
- Build template preview.
- Build authentication pages.

**Phase 4 — Dashboard**

- Build dashboard layout.
- Build wedding management pages.
- Build guest management.
- Build settings.

**Phase 5 — Wedding Editor**

- Build the visual editor.
- Implement local editor state.
- Implement live invitation preview.

**Phase 6 — Public Invitation**

- Build the three wedding templates.
- Build the public invitation page.
- Implement local interactions.

**Phase 7 — Quality Assurance**

- Run the application.
- Check every route.
- Fix TypeScript errors.
- Fix console errors.
- Check responsive layouts.
- Check Khmer typography.
- Verify all interactions.

## 11. Quality Requirements

- Production-quality frontend code.
- Strong TypeScript typing.
- Clean and maintainable architecture.
- No unnecessary duplicated components.
- No giant single-file Vue components.
- No fake backend integration.
- No broken navigation.
- No dead buttons.
- No unfinished placeholder sections.
- Accessible form labels and buttons.
- Responsive on mobile, tablet, and desktop.

## 12. Final Deliverables

When finished, provide:

1. Completed static frontend.
2. All required routes.
3. Reusable components.
4. Three distinct wedding templates.
5. Mock data.
6. Functional local interactions.
7. Responsive design.
8. README with installation and run instructions.
9. Summary of completed pages.
10. Known limitations and recommended next steps.

**FINAL INSTRUCTION:**

Prioritize visual quality, user experience, and consistency over implementing too many features quickly.

Build the frontend as a premium Cambodian wedding SaaS platform.

Do not start backend development. Do not stop after creating a plan or mockup. Implement the actual working static UI in the existing project.