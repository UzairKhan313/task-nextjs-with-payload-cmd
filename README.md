# Payload Next.js PostgreSQL Site

_A modern, dynamic, block-based web platform powered by Next.js and Payload CMS._

---

## Table of Contents

1. [Project Overview](#project-overview)
2. [Project Summary](#project-summary)
3. [Features](#features)
4. [Technology Stack](#technology-stack)
5. [Architecture Overview](#architecture-overview)
6. [Folder Structure](#folder-structure)
7. [Pages & Routes](#pages--routes)
8. [CMS Documentation](#cms-documentation)
9. [Database](#database)
10. [Environment Variables](#environment-variables)
11. [Installation](#installation)
12. [Running Locally](#running-locally)
13. [Build](#build)
14. [Development Workflow](#development-workflow)
15. [How Content Flows](#how-content-flows)
16. [Block System](#block-system)
17. [UI Component Documentation](#ui-component-documentation)
18. [API Documentation](#api-documentation)
19. [Authentication](#authentication)
20. [Testing](#testing)
21. [Deployment](#deployment)
22. [Troubleshooting](#troubleshooting)
23. [Future Improvements](#future-improvements)
24. [Contribution Guide](#contribution-guide)
25. [Author](#author)

---

## 1. Project Overview

This application is a dynamic, highly customizable web platform built to give marketing and content teams complete control over page layouts without needing developer intervention for everyday changes.

It leverages a Headless CMS approach natively integrated into a Next.js App Router application. Editors can build pages block-by-block (e.g., adding a Hero, then Features, then a Call to Action) using the integrated Payload CMS Admin Dashboard. Developers benefit from a unified codebase where both the CMS config and frontend templates exist in a single repository.

**Business Purpose:** To provide a robust, SEO-friendly, and blazing-fast website that empowers non-technical users to manage content seamlessly while retaining a premium, type-safe developer experience.

---

## 2. Project Summary

The system is a monolith consisting of a Next.js 15+ App Router application that internally hosts Payload CMS v3. By keeping the CMS and the frontend in the same environment, the application natively queries the database using Payload's Local API—avoiding HTTP overhead. Content is stored in a PostgreSQL database via Drizzle ORM. The frontend consumes this data dynamically to render block-based pages styled with Tailwind CSS v4.

---

## 4. Features

- **Payload CMS Integration:** Natively embedded headless CMS for managing pages, navigation, media, and users.
- **Block-based Page Builder:** Construct complex layouts dynamically by stacking predefined blocks (Hero, Features, CTA, Testimonials, FAQ, Image/Text, Rich Text).
- **Dynamic Pages:** Supports arbitrary URLs configured via the CMS (e.g., `/services/marketing`).
- **Rich Text Editing:** Lexical editor integration for advanced text formatting and internal linking.
- **Global Navigation & Footer Management:** CMS-managed site configuration including navbar links and footer details.
- **SEO Support:** Configurable meta titles, descriptions, and OpenGraph images directly from the CMS.
- **Tailwind v4 Styling:** Cutting-edge utility-first CSS using CSS variables and modern custom variants.
- **Reusable Components:** Strictly typed UI components (Buttons, Badges, Cards, Sections).
- **Responsive Design:** Mobile-first layouts optimized for all screen sizes.

---

## 5. Technology Stack

| Category            | Technology           | Reason for Selection                                     |
| ------------------- | -------------------- | -------------------------------------------------------- |
| **Framework**       | Next.js (App Router) | React server components, robust routing, API routes.     |
| **Runtime**         | Node.js (>= 20.9.0)  | Required by Payload CMS v3 and Next.js.                  |
| **Language**        | TypeScript           | End-to-end type safety between CMS schemas and frontend. |
| **Database**        | PostgreSQL           | Robust, scalable relational database.                    |
| **CMS**             | Payload CMS v3       | Headless, config-as-code, runs natively within Next.js.  |
| **Styling**         | Tailwind CSS v4      | Extremely fast utility class rendering using native CSS. |
| **Icons**           | Lucide React         | Clean, scalable SVG icons.                               |
| **Package Manager** | npm / pnpm           | Dependency management.                                   |

---

## 6. Architecture Overview

### Diagram

```mermaid
flowchart TD
    User([User / Browser])
    Admin([Content Editor])

    subgraph "Next.js Application"
        Router[Next.js App Router]
        Frontend[React Server Components]
        PayloadAdmin[Payload CMS Admin Panel]
        LocalAPI[Payload Local API]
    end

    Database[(PostgreSQL Database)]

    User -->|Visits Website| Router
    Router -->|Renders Pages| Frontend
    Frontend -->|Queries Data| LocalAPI
    LocalAPI -->|Reads| Database

    Admin -->|Logs In| PayloadAdmin
    PayloadAdmin -->|Writes Content| Database
```

### Flow Explained

1. **Content Management:** Editors navigate to `/admin` to use the Payload CMS panel. Updates are stored in Postgres.
2. **Data Flow:** When a user requests a frontend page, Next.js executes Server Components.
3. **Rendering Flow:** The server queries Payload's **Local API** (`getPayload()`), skipping HTTP network requests. The payload config queries the database, formats the data, and passes it to React for rendering the HTML.

---

## 7. Folder Structure

```text
├── src/
│   ├── app/                 # Next.js App Router root
│   │   ├── (frontend)/      # Public website routes (/, /about, /[slug])
│   │   └── (payload)/       # Payload CMS specific routes (/admin, /api)
│   ├── blocks/              # CMS Block configurations and React Components
│   ├── collections/         # Payload CMS database collection schemas
│   ├── components/          # React components
│   │   ├── ui/              # Reusable base UI elements (Buttons, Cards, etc.)
│   │   └── ...              # Layout components (Navbar, Footer, PageContent)
│   ├── globals/             # Payload CMS global schemas (e.g., SiteConfig)
│   ├── lib/                 # Utility functions and data fetchers
│   ├── payload-types.ts     # Auto-generated TypeScript interfaces for CMS data
│   └── payload.config.ts    # Main Payload CMS configuration file
├── public/                  # Static assets (favicons, fonts)
├── .env                     # Environment variables
├── next.config.js           # Next.js configuration
├── package.json             # Dependencies and scripts
└── tsconfig.json            # TypeScript configuration
```

---

## 8. Pages & Routes

| Route     | Purpose           | Data Source                           | Auth Required | CMS Managed     |
| --------- | ----------------- | ------------------------------------- | ------------- | --------------- |
| `/`       | Homepage          | CMS Pages Collection (`slug: home`)   | No            | Yes             |
| `/about`  | About Page        | CMS Pages Collection (`slug: about`)  | No            | Yes             |
| `/[slug]` | Dynamic Pages     | CMS Pages Collection (`slug: <slug>`) | No            | Yes             |
| `/admin`  | CMS Dashboard     | Payload Admin UI                      | Yes           | No (Configured) |
| `/api/*`  | Payload REST APIs | Payload CMS Core                      | Varies        | Yes             |

---

## 9. CMS Documentation

- **Collections:**
  - `Pages`: The core content structure. Each page has a title, slug, SEO metadata, and a `layout` array (Blocks).
  - `Users`: Handles authentication for the Admin panel.
  - `Media`: Handles image and file uploads.
- **Globals:**
  - `SiteConfig`: A single document defining global navbar links and footer settings.
- **Blocks:** The page builder includes `Hero`, `Features`, `CTA`, `FAQ`, `Testimonials`, `ImageText`, and `RichText`.
- **Rich Text:** Powered by the Lexical editor integration for deep customization.

---

## 10. Database

- **Database Used:** PostgreSQL
- **Connection:** Managed natively by Payload via `@payloadcms/db-postgres` which utilizes Drizzle ORM internally.
- **Configuration:** Managed in `src/payload.config.ts`.
- **Schema Management:** Payload automatically handles table generation and migrations during startup/development when in Dev mode.

---

## 11. Environment Variables

| Variable                 | Purpose                           | Required | Default / Example                                  |
| ------------------------ | --------------------------------- | -------- | -------------------------------------------------- |
| `DATABASE_URI`           | Postgres connection string        | Yes      | `postgresql://postgres:password@127.0.0.1:5432/db` |
| `PAYLOAD_SECRET`         | Secret key used for auth & tokens | Yes      | `super-secret-random-string`                       |
| `NEXT_PUBLIC_SERVER_URL` | Base URL of the application       | No       | `http://localhost:3000`                            |

---

## 12. Installation

```bash
# 1. Clone the repository
git clone https://github.com/UzairKhan313/Payload-Next.js-PostgreSQL-Site.git
cd Payload-Next.js-PostgreSQL-Site

# 2. Install dependencies
npm install
```

---

## 13. Running Locally

```bash
# 1. Start a local PostgreSQL instance (e.g., using Docker or a local installation)

# 2. Create a .env file and set the variables
cp .env.example .env
# Edit .env to set your DATABASE_URI and PAYLOAD_SECRET

# 3. Start the development server
npm run dev

# 4. Open the website:
# Frontend: http://localhost:3000
# Admin Dashboard: http://localhost:3000/admin

# 5. On the first run, the Admin Dashboard will prompt you to create an Admin user.
```

---

## 14. Build

To create a production-ready build:

```bash
# 1. Build the Next.js application and Payload admin panel
npm run build

# 2. Start the production server
npm start
```

---

## 15. Development Workflow

1. **Adding a New Page:** Go to `/admin`, click "Pages", click "Create New", set the slug, and add blocks.
2. **Creating a New UI Component:** Place it in `src/components/ui/`, style it using Tailwind classes.
3. **Adding a New Block:**
   - Create a folder in `src/blocks/<BlockName>`.
   - Define the schema in `config.ts`.
   - Build the React template in `Component.tsx`.
   - Register it in `src/collections/Pages.ts` and `src/blocks/RenderBlocks.tsx`.
4. **Updating TypeScript Types:** Run `npm run generate:types` when you change Payload schemas.

---

## 16. How Content Flows

1. **Editor:** The marketing team logs into `http://localhost:3000/admin`.
2. **Payload Admin:** They edit the "Home" page and update the Hero block text.
3. **Database:** Upon saving, Payload writes the JSON representation of the blocks to Postgres.
4. **Next.js:** A user navigates to `/`. The `page.tsx` server component invokes `getPageBySlug('home')`.
5. **Website:** `RenderBlocks.tsx` maps the JSON blocks back to their respective React components and returns pure HTML to the user.

---

## 17. Block System

The Block System is the heart of the page builder.

1. **Schema (`config.ts`):** Defines the CMS fields (e.g., a "heading" text field).
2. **Component (`Component.tsx`):** A React functional component that accepts the CMS fields as props and renders HTML.
3. **Rendering:** `src/blocks/RenderBlocks.tsx` loops over the `layout` array retrieved from the database, checks the `blockType`, and dynamically imports/renders the corresponding React component.

---

## 18. UI Component Documentation

All core UI components live in `src/components/ui/`:

- **Badge.tsx:** Small status indicators or pills. Used in Features or pricing.
- **Button.tsx:** Standardized buttons (`primary`, `secondary`, `outline`, `ghost`).
- **Card.tsx:** A bordered/shadow container for structured content (like Testimonials).
- **Heading.tsx:** Standardized `h1` through `h6` typography.
- **Section.tsx:** Container wrappers for layout sections, controlling padding and background colors (`default`, `muted`, `accent`).
- **Text.tsx:** Standardized paragraph styles.

---

## 19. API Documentation

Because Next.js and Payload are unified:

- **Local API:** Used for Server Components (e.g., `payload.find()`). This does not use HTTP.
- **REST API:** Automatically generated by Payload at `/api/<collection-name>`.
- **GraphQL:** Payload automatically generates a GraphQL API at `/api/graphql` (can be disabled if unused).

_Note: The frontend strictly relies on the Local API for internal rendering._

---

## 20. Authentication

- **Login:** Users log in at `/admin/login`.
- **Admin Access:** Handled exclusively through the `Users` collection in Payload.
- **Security:** Passwords are hashed using bcrypt. Sessions are managed via HttpOnly JWT cookies.

---

## 21. Testing

_Checklist for manual verification:_

- [ ] **Installation:** Did `npm install` complete without errors?
- [ ] **Database:** Is Postgres running and accepting connections?
- [ ] **CMS:** Can you log into `/admin` and create a Page?
- [ ] **Routes:** Does `/`, `/about`, and `/admin` resolve 200 OK?
- [ ] **TypeScript:** Run `npx tsc --noEmit` to verify type safety.
- [ ] **Lint:** Run `npm run lint` to catch code standard violations.

---

## 22. Deployment

Typical deployment involves platforms like Vercel, Railway, or a traditional VPS:

1. Connect your GitHub repository to Vercel.
2. Set the Environment Variables (`DATABASE_URI`, `PAYLOAD_SECRET`).
3. Set the build command to `npm run build`.
4. Deploy.

_Note: Ensure your PostgreSQL database is hosted externally (e.g., Supabase, Neon, AWS RDS) and accessible to the deployment server._

---

## 23. Troubleshooting

- **Cannot find module '@payloadcms/db-postgres' (or similar):** Restart your VS Code TypeScript Language Server. This is a caching issue.
- **Images not appearing:** Ensure your `getPageBySlug` fetches use at least `depth: 2` (or `depth: 1` minimum) to populate media relations instead of just returning IDs.
- **Database Connection Error:** Verify `DATABASE_URI` is correct and Postgres is running locally.

---

## 24. Future Improvements

- **Blog Architecture:** Add a `Posts` collection and `Categories` collection for content marketing.
- **Live Preview:** Implement Payload's Live Preview to see frontend changes instantly in the CMS.
- **Analytics:** Integrate Google Analytics or Plausible via `layout.tsx`.
- **Media Optimization:** Offload image hosting to AWS S3 using Payload's cloud storage plugins instead of the local filesystem.

---

## 25. Contribution Guide

- **Coding Standards:** Follow the existing Prettier and ESLint configuration.
- **Folder Conventions:** Place new CMS blocks in `src/blocks/` and shared UI elements in `src/components/ui/`.
- **TypeScript:** Avoid `any` types. Rely on the auto-generated types from `payload-types.ts`.

## 26. Author

Uzair Khan.
