# Vibe-Coded Personal Website

An individual personal portfolio project for Software Engineering TSIS #01 at Kazakh-British Technical University (KBTU). The site introduces an Information Systems student and presents education, QA internship experience, interests, and professional contact links. The intended audience includes recruiters, software engineers, instructors, and classmates.

## Current status

The portfolio supports English, Kazakh, and Russian. It includes a responsive navigation menu, current-section indicators, and a keyboard-operable photo lightbox. The portfolio is deployed on InfinityFree, and the owner confirmed that the public HTTPS homepage opens and shows the portfolio without an observed error. [Live portfolio](https://ryskul-daulet.freedev.app/)

The documented mobile Lighthouse score of 97 was measured locally. A hosted Lighthouse score and full per-asset network trace were not retained.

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
| Local only | `test-results/`, `submission/` | Ignored QA evidence and private instructor deliverables |
| Exists | `index.html` | Semantic page structure, section anchors, and English content |
| Exists | `assets/css/styles.css` | Responsive layout and visual styles |
| Exists | `assets/js/main.js` | Navigation, language switching, photo lightbox, clipboard controls, and motion preferences |
| Exists | `assets/js/translations.js` | English, Kazakh, and Russian translation dictionaries |

## Local development

To preview the site locally, copy the approved runtime files into a separate release directory. With Python 3 installed on Windows, run the following from PowerShell, using the actual release directory name.

```powershell
py -m http.server 8000 --bind 127.0.0.1 --directory "$env:TEMP	sis-01-release"
```

Open `http://127.0.0.1:8000/` in a browser. Press Ctrl+C to stop the server. The site requires no build step.

## Deployment

The deployment uses a free InfinityFree subdomain over HTTPS. The current source release uses `index.html`, `assets/css/styles.css`, `assets/js/main.js`, `assets/js/translations.js`, `assets/favicon.png`, and the six approved images listed below. Copy only these files into the release directory, then upload its contents directly into `htdocs`. Preserve relative paths and filename case. The favicon is a 64 × 64 PNG prepared from the owner-supplied monogram.

- `images/main-photo-public.png`
- `images/rubiks-cube-public.png`
- `images/gym.png` and `images/gym2.png`
- `images/book1.jpg` and `images/book2.jpg`

Git ignores the local image directory. Two restricted original photographs remain reachable through older public Git commits. Keep Git metadata, private references, internal documentation, raw evidence and submission files outside the hosting document root. [T6 repository-history finding](docs/06-testing-and-quality-assurance.md#6-security-dependability-and-recovery)

## Project documentation

- [Requirements and Agile plan](docs/01-requirements-and-agile-plan.md)
- [Content inventory, privacy, and ethics plan (internal)](docs/02-content-inventory-privacy-and-ethics.md)
- [Software design and UML](docs/03-software-design.md)
- [T6 testing and quality assurance](docs/06-testing-and-quality-assurance.md)
- [T7 AI collaboration and evaluation](docs/07-ai-collaboration-and-evaluation.md)
- [T8 deployment and reflection](docs/08-deployment-and-reflection.md)
- [Sitemap](docs/diagrams/portfolio-sitemap.mmd)
- [Use-case diagram](docs/diagrams/portfolio-use-case.puml), [component diagram](docs/diagrams/portfolio-components.puml), and [language-switching activity diagram](docs/diagrams/portfolio-language-activity.puml)
- [Desktop wireframe](docs/wireframes/desktop-wireframe.md) and [mobile wireframe](docs/wireframes/mobile-wireframe.md)
