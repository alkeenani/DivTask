# DivTask

A lightweight, browser-only productivity workspace for projects, tasks, and notes — with a dashboard, dark/light themes, and a GitHub developer explorer. No backend, no build step; everything persists in `localStorage`.

![HTML5](https://img.shields.io/badge/HTML5-E34F26?logo=html5&logoColor=white)
![CSS3](https://img.shields.io/badge/CSS3-1572B6?logo=css3&logoColor=white)
![JavaScript](https://img.shields.io/badge/Vanilla%20JavaScript-ES%20Modules-F7DF1E?logo=javascript&logoColor=black)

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

- **HTML5** — semantic multi-page structure
- **CSS3** — custom properties (design tokens), Grid/Flexbox, glassmorphism note cards, responsive breakpoints
- **Vanilla JavaScript (ES Modules)** — no framework, no build step
- **Font Awesome 6** via CDN
- **GitHub REST API** — developer search
- **localStorage** — all persistence

## Getting started

No dependencies or build tools are required:

```bash
git clone https://github.com/alkeenani/DivTask.git
cd DivTask
```

Because the app loads HTML components with `fetch()` and uses ES modules, it must be served over HTTP — opening `index.html` directly with `file://` will not work:

```bash
# Option 1: Python
python -m http.server 8000

# Option 2: Node
npx serve .
```

Then open http://localhost:8000.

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
├── css/
│   ├── style.css         # Main styles and design tokens
│   └── responsive.css    # Tablet/mobile breakpoints
├── components/           # Injected HTML partials (sidebar, header, modals)
└── js/
    ├── main.js           # Header, theme, mobile menu, profile sync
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
    └── modal.js          # Open/close helpers, alerts, delete confirm
```

## How it works

- The header, sidebar, and add/edit forms are HTML partials in `components/`, fetched and injected into every page.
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

## Limitations

- **No backend** — data lives in the current browser's `localStorage`; clearing site data deletes it, and it does not sync across devices.
- **GitHub API** — unauthenticated requests are rate-limited to 60 requests/hour per IP.
- **Static hosting** — serve from the repository root so the relative `components/` fetches resolve.

## What I learned

- Building a multi-page app with shared components and no framework: injected partials, ES modules, and event-driven state sync
- Designing a small data layer over `localStorage` with CRUD, derived progress, and filtering
- Consuming a public REST API (GitHub) with loading, empty, and rate-limit states in mind

## Author

**Mohamed Ebrahim** — MERN Stack / Front-End Developer

- Portfolio: https://my-portfolio-alkenani.vercel.app/
- LinkedIn: https://www.linkedin.com/in/mohamed-alkenani/
- GitHub: [@alkeenani](https://github.com/alkeenani)
