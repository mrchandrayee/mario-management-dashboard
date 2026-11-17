# Mario — Management Dashboard

[![Live Demo](https://img.shields.io/badge/Live%20Demo-GitHub%20Pages-blue?style=for-the-badge&logo=github)](https://mrchandrayee.github.io/mario-management-dashboard/)
[![HTML](https://img.shields.io/badge/HTML5-E34F26?style=for-the-badge&logo=html5&logoColor=white)](https://developer.mozilla.org) [![CSS](https://img.shields.io/badge/CSS3-1572B6?style=for-the-badge&logo=css3&logoColor=white)](https://developer.mozilla.org) [![JavaScript](https://img.shields.io/badge/JavaScript-F7DF1E?style=for-the-badge&logo=javascript&logoColor=black)](https://developer.mozilla.org)
[![License: MIT](https://img.shields.io/badge/License-MIT-green?style=for-the-badge)](./LICENSE)

A responsive, dependency-free HTML/CSS/JavaScript recreation of the 8.4-second screen recording.

## Run
Open `index.html` in Chrome, Edge, Firefox or Safari. No npm install/build step is needed.

Optional local server:
```bash
python3 -m http.server 8000
```
Open `http://localhost:8000`.

## Screens included
- **Overview:** Good morning, Dora; where-the-work-stands status bars; studio pulse; studio account; task status donut; up-next list.
- **Tasks:** Up next, In progress, In review and Done Kanban columns; Board / All tasks / My tasks; search; drag and drop; create task; CSV export.
- **Projects:** Slate cards and Timeline/Gantt view; project details and create project.
- **Calendar:** Weekly calendar with studio events.
- **Team:** Team members, role, active tasks and capacity.
- **Activity:** Recent studio activity feed.
- **Budget:** Studio account, receivables and invoice table.
- **Inbox:** Client message list.
- **Settings:** Workspace preference categories.
- Global task search (Ctrl/Cmd + K), quick new task, and working time tracker.

## Source code visible in the recording
`src/motion.ts` preserves the readable `slidePill(pill, target)` TypeScript/GSAP fragment shown in the lower code panel. The visible details include:
- `W = box.offsetWidth`, `H = box.offsetHeight`
- target edge measurements `l`, `t`, `r`, `b`
- `clip()` helper with `inset(... round 14px)`
- `gsap.set(pill, { clipPath: clip(st) })`
- leading-edge and trailing-edge tween with `0.36` / `0.55` durations
- `power3.out` / `power3.inOut`

The original source panel is only a small code excerpt. It is transcribed separately and not required by the runnable vanilla JS app. The complete original source repository was not visible, so the UI is reconstructed from the video.

## Demo data
Task titles, project names, team names, budget figures, and account amounts are sample data reproduced from visible parts of the recording where legible. This is a front-end prototype: there is no database, real invoicing, authentication, email, or cloud sync.

## 👨‍💻 Author

**mrchandrayee** · [GitHub](https://github.com/mrchandrayee)

## 📄 License

[MIT License](./LICENSE)
