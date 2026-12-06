<div align="center">

<img src="public/logo.png" alt="DormSphere logo" width="96" />

# DormSphere

**A hostel management system for students and hostel staff, all in one place**

Room booking · Automatic eligibility checks · Complaints & maintenance · QR curfew monitoring · Role-based dashboards with AI-assisted analytics

[![React](https://img.shields.io/badge/React-19-61DAFB?logo=react&logoColor=white)](https://react.dev)
[![Vite](https://img.shields.io/badge/Vite-8-646CFF?logo=vite&logoColor=white)](https://vite.dev)
[![Supabase](https://img.shields.io/badge/Supabase-Postgres%20%7C%20Auth%20%7C%20Storage-3ECF8E?logo=supabase&logoColor=white)](https://supabase.com)
[![Vercel](https://img.shields.io/badge/Deployed%20on-Vercel-000000?logo=vercel&logoColor=white)](https://hostel-management-systemfyp.vercel.app/)
[![PWA](https://img.shields.io/badge/Installable-PWA-2e7a4e)](https://hostel-management-systemfyp.vercel.app/)

[**Live demo →**](https://hostel-management-systemfyp.vercel.app/)

</div>

---

## About

In many campus hostels, most of the work still happens by hand or over WhatsApp: booking and allocating rooms, checking who is eligible for a room, reporting complaints and repairs, and keeping curfew records. With no central system, room availability is hard to track, booking and repair status is hard to follow up, and curfew records are easy to get wrong. Wardens also have no single place to see what is happening across the hostels.

DormSphere brings all of this into one installable web app, with a dashboard for each role: **students, wardens, finance and technicians**.

<p align="center">
  <img src="docs/screenshots/sign-in.jpg" alt="DormSphere sign-in page" width="820" />
</p>

## Goals

1. An integrated system for **room booking** with **automated student eligibility verification**.
2. A **centralised management and reporting module** with role-based dashboards and **AI-assisted analytics** for monitoring and decision-making.
3. Hostel operations tools for **complaint handling, maintenance tracking** and **QR code-based check-in / check-out with curfew monitoring**.

## Design

DormSphere uses one calm, **natural** look across every side of the app.

- **Palette:** neutral whites and soft charcoal with a **leaf-green** accent and a **soft blue** second colour. One set of colour tokens drives the sign-in page and all four dashboards.
- **Type:** **Fraunces** (serif) for big headings, **DM Sans** for everything else.
- **Frosted glass:** the sign-in page and the student side sit on a softly **blurred hostel-photo slideshow**, with see-through glass panels on top. If a browser doesn't support blur, or the user prefers less transparency, it falls back to solid panels.
- **Staff console:** the warden, finance and technician sides use a clean admin layout with flat cards, hairline borders and a docked sidebar.
- **Light & dark mode:** follows the device setting by default and can be switched anytime. The choice is saved with no flash on load.
- **Accessible:** text and accent colours meet **WCAG AA (4.5:1)** contrast, every control has a visible focus ring, and statuses use labels and symbols as well as colour, so colour-blind users can read them too.
- **Mobile first:** on phones the sidebar becomes a top bar plus a bottom tab bar (Home, Rooms, Complaint, Curfew), and the app can be installed to the home screen.

## Features

### 🎓 Student
- Sign up, verify by email, and sign in with **email/password or fingerprint (passkey)**. Fingerprint is optional and offered only after the account exists.
- **Complete Profile** with programme and hostel/room picked from dropdowns, plus semester, birthday, gender and emergency contact
- First-time **welcome tour** of the dashboard
- Browse hostels → floors → rooms and **request a booking** for this or next semester, then track approval on the Status tab
- **Automatic eligibility check** that shows the reason for the result (for example, waiting for Finance verification or an overdue payment)
- Rooms are matched by gender, and the database enforces this too
- **Submit complaints** with a photo (and mark them urgent), then follow the repair status
- **Curfew check-in / check-out** by scanning the QR poster at the hostel entrance (location-checked, one sign-in per phone)
- Home page with hostel news, **emergency alerts**, curfew and booking status, today's transport, and a **hostel fee reminder** with the outstanding balance
- Transport timetable, a **Help Center** chat with the warden, notifications, and clear-history options

### 🛡️ Warden
- **Overview dashboard** with charts, a "needs attention" strip and live updates
- Approve or reject bookings; view student details, emergency contacts and eligibility
- **Override eligibility** with a written reason, which always wins over the automatic result
- **Occupancy view**: occupied vs vacant beds per hostel, residents per room, and room transfers
- Manage **hostels and rooms** (floors, capacity, price, gender, photos, map)
- Assign complaints to technicians and track open, urgent and long-running cases
- **Curfew monitoring**: who is out right now, overdue alerts, full movement history and per-hostel QR posters
- Post news and **emergency announcements**; edit the transport timetable; reply in the Help Center
- **AI assistant** that answers questions about hostel data (with suggested questions), plus **AI predictions** for planning
- **Activity log** (audit trail) of every important action
- **Export reports** (summary, occupancy, curfew, complaints, bookings) with charts, as **PDF, Word or Excel**

### 💳 Finance
- **Verify new student accounts** before they can book rooms
- Add hostel fee charges, record full or partial payments, and see each student's **remaining balance**
- Send **payment reminders** that appear on the student's Home page
- Summary dashboard and exportable payment reports

### 🔧 Technician
- View assigned maintenance requests (with photos)
- Update the status (Pending → In Progress → Completed) and add remarks
- View completed work history

## Screenshots

**Student**: frosted glass over the hostel photos

<p align="center">
  <img src="docs/screenshots/student-home.jpg" alt="Student Home with emergency alert, payment reminder and room card" width="410" />
  <img src="docs/screenshots/student-rooms.jpg" alt="Student room booking, choosing a hostel" width="410" />
</p>

**Warden**: clean admin console, in dark and light mode

<p align="center">
  <img src="docs/screenshots/warden-overview.jpg" alt="Warden overview dashboard (dark mode)" width="410" />
  <img src="docs/screenshots/warden-overview-light.jpg" alt="Warden overview dashboard (light mode)" width="410" />
</p>
<p align="center">
  <img src="docs/screenshots/warden-occupancy.jpg" alt="Warden occupancy view" width="410" />
  <img src="docs/screenshots/warden-curfew.jpg" alt="Warden curfew monitoring" width="410" />
</p>

**Finance & mobile**

<p align="center">
  <img src="docs/screenshots/finance-payments.jpg" alt="Finance outstanding balances" width="410" />
  <img src="docs/screenshots/sign-in-mobile.jpg" alt="Mobile sign-in" width="196" />
  <img src="docs/screenshots/student-mobile.jpg" alt="Student Home on a phone with the bottom tab bar" width="196" />
</p>
<p align="center"><sub>Screenshots use sample data.</sub></p>

## Tech stack

| Layer | Technology |
| --- | --- |
| Frontend | React 19, Vite 8, plain CSS with shared design tokens (light/dark themes) |
| Backend & database | Supabase: PostgreSQL with Row Level Security, Auth, Storage, Realtime |
| Server functions | Supabase Edge Functions (Deno): `ai-summary`, `curfew-scan`, `passkey` |
| AI | Groq API (free tier) as the main provider, with optional Claude and Gemini fallbacks |
| Charts & reports | Chart.js, jsPDF + AutoTable, docx, ExcelJS |
| QR & biometrics | `qrcode`, `html5-qrcode`, WebAuthn passkeys (`@simplewebauthn/browser`) |
| Email | Branded Supabase Auth email templates (confirmation, recovery, magic link, email change) |
| Hosting | Vercel (installable PWA with a service worker) |

## Security

- **Row Level Security** on every table: students see only their own records; staff see only what their role needs.
- Role checks happen in the database (`is_warden()`, `is_finance()`, `is_technician()`), not only in the UI.
- **Eligibility is set by the database**: students can't change their own status, and room requests from students who aren't eligible are blocked.
- Booking rules (gender match, one active booking per semester, Finance verification) are enforced by database triggers and constraints, so requests sent straight to the API are refused too.
- Staff sign-up requires a staff code from the hostel office.
- Curfew scans are checked server-side against each hostel's GPS location, from a phone that has signed in once.
- Important actions are written to an **audit log** by database triggers. Wardens can read it but not edit it.
- AI API keys live only as Supabase secrets and are never sent to the browser.
- Inactivity timeout and automatic sign-out when the app is left.

## Getting started

### Prerequisites
- [Node.js](https://nodejs.org) 20 or newer
- A [Supabase](https://supabase.com) project
- (Optional) the [Supabase CLI](https://supabase.com/docs/guides/cli) for deploying edge functions

### 1. Install

```bash
git clone https://github.com/RafAmeer/hostel-management-system.git
cd hostel-management-system
npm install
```

### 2. Environment variables

Create a `.env` file in the project root:

```env
VITE_SUPABASE_URL=https://<your-project>.supabase.co
VITE_SUPABASE_ANON_KEY=<your-anon-key>
```

### 3. Database

Run the SQL files in [`supabase/migrations`](supabase/migrations) in date order using the Supabase SQL editor (or `supabase db push`). Every migration can safely be run more than once.

### 4. Edge functions

```bash
supabase functions deploy ai-summary
supabase functions deploy curfew-scan --no-verify-jwt
supabase functions deploy passkey --no-verify-jwt

supabase secrets set GROQ_API_KEY=<your-key>        # main AI provider (free)
supabase secrets set GEMINI_API_KEY=<your-key>      # optional backup
supabase secrets set ANTHROPIC_API_KEY=<your-key>   # optional backup
```

### 5. Run

```bash
npm run dev       # start the dev server
npm run build     # production build
npm run preview   # preview the production build
npm run lint      # lint the code
```

## Project structure

```
├── public/                  # logo, PWA icons, manifest, service worker, hostel photos
├── src/
│   ├── App.jsx              # auth flow, sign-in page, role routing
│   ├── earthy-theme.css     # shared colour + type tokens (Natural palette, light/dark)
│   ├── auth.css             # sign-in page (frosted glass over the slideshow)
│   ├── student-theme.css    # student side layout + glass panels
│   ├── warden-console.css   # staff admin console layout
│   ├── mobile.css           # phone layout (top bar + bottom tabs)
│   ├── pages/               # Student, Warden, Finance, Technician dashboards + curfew scan page
│   ├── components/          # shared UI and dashboard tabs
│   ├── hooks/               # theme, notifications, idle timeout, PWA install …
│   ├── lib/                 # Supabase client, analytics, predictions, reports, curfew, payments …
│   └── data/                # starter hostel and programme data
├── supabase/
│   ├── migrations/          # database schema, RLS policies, triggers
│   ├── functions/           # edge functions (AI, curfew scan, passkeys)
│   └── templates/           # branded auth email templates
└── docs/screenshots/
```

## Author

Designed and built by **Ashraf Fakhrul Ameeruddin Lizam** ([@RafAmeer](https://github.com/RafAmeer)).

---

<sub>© 2026 DormSphere. Hostel names and room data in the app are sample content for demonstration.</sub>
