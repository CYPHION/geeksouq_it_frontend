# GeekSouq

A marketing and lead-generation website for a software agency, built with Create React App. The site consists of a landing page (hero, portfolio, pricing, testimonials, process timeline, FAQs), a set of client brief/intake forms, and a small admin portal for viewing submitted forms.

## Tech Stack

- **React 18** (function components + hooks)
- **Create React App** (`react-scripts` 5.0.1)
- **React Router v6** for client-side routing
- **Sass/SCSS** for styling
- **axios** for HTTP requests to the backend API
- **framer-motion** + `react-intersection-observer` for scroll animations
- **html2canvas** + **jspdf** for generating PDF snapshots of brief forms
- **lottie-react** for the splash/loading animation
- **react-hot-toast** for notifications
- **react-calendly** for the embedded scheduling widget

## Getting Started

### Prerequisites

- Node.js 16+ and npm

### Installation

```bash
npm install
```

### Environment Variables

Create a `.env` file in the project root:

```
REACT_APP_ADMIN_EMAIL=<admin portal email>
REACT_APP_ADMIN_PASSWORD=<admin portal password>
```

### Running Locally

```bash
npm start
```

The app runs at [http://localhost:3000](http://localhost:3000).

### Building for Production

```bash
npm run build
```

The production build is output to the `build/` folder.

## Available Routes

| Route | Description |
|---|---|
| `/` | Landing page (hero, portfolio, pricing, testimonials, timeline) |
| `/faq` | Frequently asked questions |
| `/privacy-policy` | Privacy policy |
| `/terms-condition` | Terms and conditions |
| `/website-form` | Website project brief form |
| `/seo-form` | SEO project brief form |
| `/smm-form` | Social media marketing brief form |
| `/logo-form` | Logo design brief form |
| `/content-writing-form` | Content writing brief form |
| `/admin-forms` | Admin portal for submitted brief forms |

## Project Structure

```
public/               Static assets (index.html, favicons, marketing images)
src/
  App.js              Root component: router, global loader, header/footer shell
  components/
    base/             Reusable UI primitives (button, input, modal, table, accordion, ...)
    layout/           Page-level sections and routes (header, footer, home, forms, ...)
  data/               Static JSON content (pricing, FAQs, portfolio projects)
  hooks/              Custom hooks (scroll-triggered animation)
  network/            API layer (axios wrapper + endpoint catalog)
  scss/               Styles, mirroring the components tree (base / components / layout)
  utils/              Shared helpers (validation, PDF generation pipeline)
```

## Backend

This repository contains the frontend only. All dynamic data (form submissions, newsletter signups, brief-form uploads) is handled by an external REST API configured in `src/network/httpService.js`.
