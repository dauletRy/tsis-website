# Vibe-Coded Personal Website

An individual personal portfolio project for Software Engineering TSIS #01 at Kazakh-British Technical University (KBTU). The site will introduce an Information Systems student, present education and technical experience, and give visitors access to approved work and contact channels. The intended audience includes recruiters, software engineers, instructors, classmates, and other visitors interested in the portfolio.

## Current status

The requirements, content and privacy plan, and software design are documented. Website implementation and deployment are pending.

## Planned website

The portfolio will use single-page anchor navigation with eight sections in this order.

1. Home
2. About
3. Education
4. Technical Background
5. Experience
6. Interests
7. Future Goals
8. Contact

The planned stack is semantic HTML5, CSS3, and vanilla JavaScript. The site will be static. English will be the initial language, with Kazakh and Russian also available. Changing languages will keep the current section in view. The browser will store only the selected language code.

## File organization

| Status | Path | Purpose |
|---|---|---|
| Exists | `docs/` | Requirements, design, diagrams, wireframes, and internal planning records |
| Exists | `images/` | Local source assets. Review each asset before publication. |
| Exists | `evidence/` | Local directory for test and submission evidence |
| Planned | `index.html` | Semantic page structure, section anchors, and initial English content |
| Planned | `assets/css/styles.css` | Responsive layout and visual styles |
| Planned | `assets/js/main.js` | Navigation and language-switching behavior |
| Planned | `assets/js/translations.js` | English, Kazakh, and Russian translation dictionary |

## Local development

Once `index.html` exists, serve the project root over HTTP. With Python 3 installed on Windows, run the following from PowerShell.

```powershell
py -m http.server 8000 --bind 127.0.0.1
```

Open `http://127.0.0.1:8000/` in a browser. Use the same address and port when checking whether the language choice persists across reloads. Press Ctrl+C to stop the server. The planned site requires no build step.

## Planned deployment

The site will use a free InfinityFree subdomain over HTTPS. Upload the website files and individually cleared assets. Keep internal documentation, local evidence, and unapproved assets outside the public deployment.

## Project documentation

- [Requirements and Agile plan](docs/01-requirements-and-agile-plan.md)
- [Content inventory, privacy, and ethics plan (internal)](docs/02-content-inventory-privacy-and-ethics.md)
- [Software design and UML](docs/03-software-design.md)
- [Sitemap](docs/diagrams/portfolio-sitemap.mmd)
- [Use-case diagram](docs/diagrams/portfolio-use-case.puml), [component diagram](docs/diagrams/portfolio-components.puml), and [language-switching activity diagram](docs/diagrams/portfolio-language-activity.puml)
- [Desktop wireframe](docs/wireframes/desktop-wireframe.md) and [mobile wireframe](docs/wireframes/mobile-wireframe.md)
