# Y&S Legal — website and admin dashboard (React)

React implementation of the "Sapphire" redesign: a mobile-responsive public website and an admin dashboard.

## Run it

```bash
npm install
npm run dev        # http://localhost:5173
npm run build      # production build in dist/
```

Admin sign-in: `/admin/login` — demo account `admin@yandslegal.com` / `admin123`.

## Two roles

| Role   | Who                     | Routes |
|--------|-------------------------|--------|
| public | Every visitor, no login | `/`, `/about`, `/practice-areas`, `/practice-areas/:slug`, `/publications`, `/publications/:id`, `/contact`, `/legal/:tab` |
| admin  | Signed-in firm staff    | `/admin` (dashboard), `/admin/leads`, `/admin/publications`, `/admin/publications/:id` (`new` for a new one), `/admin/chatbot`, `/admin/settings` |

Admin routes are wrapped in `RequireRole` ([src/state/AuthContext.jsx](src/state/AuthContext.jsx)); anyone without the admin role is sent to the login page.

## How the pieces connect

- **Leads**: contact form, service-page form, chatbot call-back and the DPDP data-rights form create leads in Admin → Leads.
- **Blog & News**: articles and news are written in Admin → Blog & News. Published items appear on the public Blog & News page and the home page. A Hindi version shows only after it is marked "reviewed by a lawyer".
- **Settings**: phone, email, address and chatbot greetings are edited in the admin and used across the public site.
- **Languages**: the core interface has hand-written English, Hindi, French and Spanish strings; remaining content is machine-translated. Twenty-three language options are listed in [src/data/content.js](src/data/content.js).
- **Cookies**: consent banner + preferences modal; the language choice is only remembered when preference cookies are allowed.

## Before going live

This build has **no backend**. Data lives in the browser's `localStorage` ([src/state/DataContext.jsx](src/state/DataContext.jsx)) and the admin password is checked in the browser. To launch:

1. Replace `login` in `AuthContext.jsx` with a real auth API, and check the admin role on the server for every admin request.
2. Replace the actions in `DataContext.jsx` (`addLead`, `savePublication`, `updateSettings`, …) with API calls. Components only use those actions, so the UI does not need to change.
3. Configure server-side email lead alerts.
4. Fill in the bracketed placeholders (`[number]`, `[Office address]`, team names, FAQ answers, legal-page values) and have the firm review the legal pages.
5. Configure the host to serve `index.html` for all routes (SPA fallback).

## Prototype update (navy and ice-blue theme)

- Primary navy `#102D72`, deep navy `#0B1F4D`, royal blue `#2563EB`, ice blue `#DCEEFF`, and white are defined as shared tokens in `src/styles.css`.
- The homepage hero uses `public/llll.png` with a navy contrast overlay; inner-page heroes, cards, buttons, forms, navigation, and footer use the shared palette.
- Languages: English, Hindi, French and Spanish have hand-written core-interface strings; the remaining page content and 19 additional language options use machine translation. Translation quality is not professionally reviewed.
- Bar Council of India: first-visit disclaimer gate (`DisclaimerGate`); testimonials, unverified performance claims and placeholder enrolment numbers are omitted.
- Public content follows the current firm's website: services, About, Contact, and Blog & News. Careers, newsletter subscriptions, meeting booking and WhatsApp links are not included.
- `/practice-areas/:slug` pages are driven by `SERVICE_DETAILS` in `src/data/content.js`.
- All data is demo data (localStorage key `yns-data-v3`). Public forms and the assistant save only to the current browser and do not send enquiries. Do not enter real personal or confidential information.
- The disclaimer and neutral copy are a prototype starting point, not a compliance determination. Have the firm's counsel review the final website, all claims and every user flow before launch.
