# Vibe-Coded Personal Website

An individual personal portfolio project for Software Engineering TSIS #01 at Kazakh-British Technical University (KBTU). The site introduces an Information Systems student and presents education, QA internship experience, interests, and professional contact links. The intended audience includes recruiters, software engineers, instructors, and classmates.

## Current status

The portfolio supports English, Kazakh, and Russian locally. It includes a responsive navigation menu, current-section indicators, and a keyboard-operable photo lightbox. Final publication review and deployment remain pending.

## Website structure

The portfolio uses single-page anchor navigation with eight sections in this order.

1. Home
2. About
3. Education
4. Technical Background
5. Experience
6. Interests
7. Future Goals
8. Contact

The static site uses semantic HTML5, CSS3, and vanilla JavaScript. The header language selector switches the interface, metadata, and accessibility text in place. Section links stay the same, and changing language preserves the current reading position as closely as the translated layout allows.

English is the default and the fallback when JavaScript or preference storage is unavailable. The site uses the single localStorage key `portfolio-language` and stores only a supported language code (`en`, `kk`, or `ru`). A blocked write still lets visitors switch languages for the current page.

## File organization

| Status | Path | Purpose |
|---|---|---|
| Exists | `docs/` | Requirements, design, diagrams, wireframes, and internal planning records |
| Exists | `images/` | Local source assets. Review each asset before publication. |
| Exists | `evidence/` | Local directory for test and submission evidence |
| Exists | `index.html` | Semantic page structure, section anchors, and English content |
| Exists | `assets/css/styles.css` | Responsive layout and visual styles |
| Exists | `assets/js/main.js` | Navigation, language switching, photo lightbox, clipboard controls, and motion preferences |
| Exists | `assets/js/translations.js` | English, Kazakh, and Russian translation dictionaries |

## Local development

To preview the site locally, serve the project root over loopback HTTP. With Python 3 installed on Windows, run the following from PowerShell.

```powershell
py -m http.server 8000 --bind 127.0.0.1
```

Open `http://127.0.0.1:8000/` in a browser. Press Ctrl+C to stop the server. The site requires no build step.

## Planned deployment

Deployment is pending. The site is planned for a free InfinityFree subdomain over HTTPS. Supply the cleared `images/` files separately during deployment and preserve their relative paths. Git ignores new files under `images/`. Previously tracked images remain in Git and require separate handling before any public repository release. Upload only the website files and individually cleared assets. Keep `private-reference/`, internal documentation, local evidence, and uncleared images outside the public deployment.

## Project documentation

- [Requirements and Agile plan](docs/01-requirements-and-agile-plan.md)
- [Content inventory, privacy, and ethics plan (internal)](docs/02-content-inventory-privacy-and-ethics.md)
- [Software design and UML](docs/03-software-design.md)
- [Sitemap](docs/diagrams/portfolio-sitemap.mmd)
- [Use-case diagram](docs/diagrams/portfolio-use-case.puml), [component diagram](docs/diagrams/portfolio-components.puml), and [language-switching activity diagram](docs/diagrams/portfolio-language-activity.puml)
- [Desktop wireframe](docs/wireframes/desktop-wireframe.md) and [mobile wireframe](docs/wireframes/mobile-wireframe.md)
