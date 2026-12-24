# Savitri Sawmill

Welcome to the **Savitri Sawmill** website repository. This project is a modern, responsive web application built to showcase the sawmill's products, services, and gallery, providing an elegant and professional online presence.

## 🚀 Tech Stack

This project is built with a cutting-edge frontend stack to ensure optimal performance, SEO, and developer experience:

- **Framework:** [TanStack Start](https://tanstack.com/start) - A full-stack React framework.
- **UI Library:** [React 19](https://react.dev/)
- **Styling:** [Tailwind CSS v4](https://tailwindcss.com/) - Utility-first CSS framework for rapid UI development.
- **Components:** Hand-written in `src/components/site`. Add [shadcn/ui](https://ui.shadcn.com/) pieces when a page needs one (`components.json` is set up).
- **Icons:** [Lucide React](https://lucide.dev/)
- **Animations:** [Framer Motion](https://www.framer.com/motion/)
- **Forms & Validation:** React Hook Form + Zod

## 🗺️ Key Pages

The application features several key routes to serve customers:

- `/` - **Home**: The landing page introducing Savitri Sawmill.
- `/about` - **About Us**: Information about the company and its history.
- `/services` - **Services**: Details on the services offered.
- `/products` - **Products**: A catalog of available timber and wood products.
- `/gallery` - **Gallery**: Images showcasing past work, facilities, and products.
- `/contact` - **Contact**: Contact information and inquiry form.
- `/privacy` - **Privacy Policy**: Standard privacy policy page.

## 🛠️ Getting Started

### Prerequisites

Ensure you have [Node.js](https://nodejs.org/) installed on your machine. We recommend using [Bun](https://bun.sh/) as the package manager.

### Installation

1. Clone the repository and navigate into the project directory.
2. Install the dependencies:

```bash
bun install
# or
npm install
```

### Environment variables

Copy `.env.example` to `.env.local` and fill in:

| Variable | Purpose |
|---|---|
| `VITE_FORMSPREE_ID` | Formspree form id for the contact page. Without it the form doesn't pretend to send; it asks visitors to use WhatsApp or email (pre-filled with their enquiry). |
| `VITE_SITE_URL` | Public origin of the site (no trailing slash) for absolute `canonical` / `og:url` tags. Defaults to `https://savitrisawmill.lovable.app`. Update `public/sitemap.xml` when this changes. |

Both are inlined into the client bundle at build time, so they must be set where the site is built.

### Development

To start the development server with hot-module replacement (HMR):

```bash
bun run dev
```

Open your browser and navigate to `http://localhost:5173`.

### Building for Production

To create an optimized production build:

```bash
bun run build
```

You can preview the production build locally with:

```bash
bun run preview
```

## 🧑‍💻 Scripts & Code Quality

This project enforces code quality and formatting through ESLint and Prettier.

- Run the linter: `bun run lint`
- Format the code: `bun run format`

GitHub Actions (`.github/workflows/ci.yml`) installs with `bun install --frozen-lockfile`, then runs lint, a Prettier check and the production build on every push and pull request.

## Before going live

- Confirm the phone and WhatsApp numbers in `src/lib/site-data.ts` (they look like placeholders).
- The social preview image in `src/routes/__root.tsx` points at a Lovable preview URL that can disappear; host an image in `public/` and point `og:image` / `twitter:image` at it.
- `src/lib/lovable-error-reporting.ts` sends runtime errors to Lovable; review it if you host elsewhere.

---

*Designed with ❤️ for Savitri Sawmill.*
