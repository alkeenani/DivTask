# DivTask

A lightweight, browser-only productivity workspace for projects, tasks, and notes — with a dashboard, dark/light themes, and a GitHub developer explorer. No backend, no build step; everything persists in `localStorage`.

![HTML5](https://img.shields.io/badge/HTML5-E34F26?logo=html5&logoColor=white)
![CSS3](https://img.shields.io/badge/CSS3-1572B6?logo=css3&logoColor=white)
![JavaScript](https://img.shields.io/badge/Vanilla%20JavaScript-ES%20Modules-F7DF1E?logo=javascript&logoColor=black)

**▶ Live demo: https://alkeenani.github.io/DivTask/**

![DivTask dashboard](docs/screenshot.svg)

> The app is also referred to as **DevTask** in some UI text.

## Features

- **Dashboard** — stat cards, overall progress ring, per-project progress, upcoming deadlines, and recent tasks
- **Projects** — create, edit, and delete projects with a color and category; progress is computed from linked tasks; search and filter by status
- **Tasks** — add, edit, complete, and delete tasks; filter by All / In Progress / Completed / To Do / Overdue; link tasks to projects; "due soon" counter
- **Notes** — create, edit, and delete notes; mark as important or normal; organize by project/category
- **GitHub Developers** — look up any GitHub user and browse their profile and top public repositories via the GitHub REST API
- **Profile & Settings** — edit name, role, email, and bio; upload a profile photo (JPG/PNG/GIF, max 2 MB); view saved-data statistics; reset the profile
- **Dark / light theme** — header toggle, persisted across visits
- **Responsive layout** — collapsible sidebar and adaptive grids for tablets and phones
- **Confirmation dialogs** — themed alerts and delete confirmations with Escape/overlay dismissal

## Tech stack

- **HTML5** — semantic multi-page structure (pages live in the repository root)
- **CSS3** — custom properties (design tokens), Grid/Flexbox, glassmorphism note cards, responsive breakpoints
- **Vanilla JavaScript (ES Modules)** — no framework, no build step
- **HTML partial components** — sidebar, header, and modals are separate files in `components/`, loaded with `fetch()` at runtime
- **Font Awesome 6** via CDN
- **GitHub REST API** — developer search
- **localStorage** — all persistence

## Getting started

No dependencies or build tools are required:

```bash
git clone https://github.com/alkeenani/DivTask.git
cd DivTask
```

> ⚠️ **A local server is required.** The sidebar, header, and modal forms are
> separate HTML partials in `components/` that the pages load with `fetch()`,
> and the scripts are ES modules. Browsers block both over `file://` (CORS),
> so double-clicking `index.html` will open the page **without** its sidebar,
> header, and modals. Serve the folder over HTTP instead:

**Option 1 — VS Code Live Server:** open the project folder in VS Code, then
right-click `index.html` → **Open with Live Server**.

**Option 2 — Python:**

```bash
python -m http.server 8000
```

Then open http://localhost:8000.

**Option 3 — Node:**

```bash
npx serve .
```

## Pages

| Page | Purpose |
|---|---|
| `index.html` | Dashboard overview |
| `projects.html` | Manage projects |
| `tasks.html` | Manage tasks (supports `?projectId=...`) |
| `notes.html` | Manage notes |
| `developers.html` | Search GitHub developers |
| `settings.html` | Profile and saved-data settings |

## Project structure

```text
DivTask/
├── index.html            # Dashboard
├── projects.html
├── tasks.html
├── notes.html
├── developers.html
├── settings.html
├── assets/
│   └── favicon.svg
├── components/           # HTML partials fetched and injected at runtime
│   ├── sidebar.html
│   ├── header.html
│   ├── addtask.html      # Add/edit task modal
│   ├── addproject.html   # Add/edit project modal
│   └── addnote.html      # Add/edit note modal
├── css/
│   ├── style.css         # Main styles and design tokens
│   └── responsive.css    # Tablet/mobile breakpoints
├── docs/
│   └── screenshot.svg    # Dashboard screenshot used in this README
└── js/
    ├── main.js           # Loads header, theme, mobile menu, profile sync
    ├── sidebar.js        # Loads sidebar, marks active link
    ├── dashboard.js      # Dashboard rendering and modals
    ├── project.js        # Projects page logic
    ├── projectData.js    # Project state, storage, rendering
    ├── tasks.js          # Tasks page logic
    ├── tasksData.js      # Task state, storage, rendering
    ├── notes.js          # Notes page logic
    ├── notesData.js      # Note state, storage, rendering
    ├── developers.js     # GitHub API search
    ├── profileData.js    # Profile state and avatar helper
    ├── settings.js       # Settings page logic
    ├── modal.js          # Open/close helpers, alerts, delete confirm
    └── utils.js          # Empty placeholder
```

## How it works

### Component loading

The shared UI is not duplicated in every page. Each page contains empty
placeholders, and JavaScript fetches the partials from `components/` and
injects them:

| Partial | Loaded by | Path |
|---|---|---|
| `components/sidebar.html` | `js/sidebar.js` | `./components/sidebar.html` |
| `components/header.html` | `js/main.js` | `./components/header.html` |
| `components/addtask.html` | `js/dashboard.js`, `js/tasks.js` | `./components/addtask.html` |
| `components/addproject.html` | `js/dashboard.js`, `js/project.js` | `./components/addproject.html` |
| `components/addnote.html` | `js/notes.js` | `./components/addnote.html` |

The paths start with `./` because `fetch()` resolves them against the
**page URL**, not the JavaScript file — and every page sits in the
repository root, next to `components/`. That keeps the components loading
both at a domain root and under a subpath such as GitHub Pages
(`/DivTask/`). Sidebar/header loading also checks `res.ok` before
injecting, so a failed request never injects an error page into the UI.

### Data layer

- Data modules (`tasksData.js`, `projectData.js`, `notesData.js`, `profileData.js`) own their state, sync with `localStorage`, and expose render/CRUD helpers.
- Updates are broadcast with custom events (`tasksUpdated`, `profileUpdated`) so every UI area stays in sync.
- User-entered text is rendered with `textContent`, never injected as HTML.

### Storage keys

| Key | Contents |
|---|---|
| `Tasks` | Task records (name, description, date, importance, project link, completion) |
| `Projects` | Project records (name, description, type, date, importance, category, color) |
| `Notes` | Note records (name, description, date, importance, category, project link) |
| `Profile` | Name, role, email, bio, photo |
| `them` / `icon` | Active theme and theme icon |

## Deployment

The app is plain static files, so any static host works — it is deployed
with **GitHub Pages** from the `main` branch root:
https://alkeenani.github.io/DivTask/

Because component paths are page-relative (`./components/...`), the same
code also works unchanged under a subpath or at a domain root.

## Limitations

- **No backend** — data lives in the current browser's `localStorage`; clearing site data deletes it, and it does not sync across devices.
- **Local server required** — `file://` cannot load the `components/` partials or ES modules (CORS); use Live Server or `python -m http.server` (see Getting started).
- **GitHub API** — unauthenticated requests are rate-limited to 60 requests/hour per IP.

## What I learned

- Building a multi-page app with shared components and no framework: injected partials, ES modules, and event-driven state sync
- How `fetch()` URL resolution really works — paths resolve against the page, which matters when deploying under a subpath like GitHub Pages
- Designing a small data layer over `localStorage` with CRUD, derived progress, and filtering
- Consuming a public REST API (GitHub) with loading, empty, and rate-limit states in mind

## Author

**Mohamed Ebrahim** — MERN Stack / Front-End Developer

- Portfolio: https://my-portfolio-alkenani.vercel.app/
- LinkedIn: https://www.linkedin.com/in/mohamed-alkenani/
- GitHub: [@alkeenani](https://github.com/alkeenani)
