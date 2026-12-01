# Repository instructions

This repository is an individual KBTU Software Engineering TSIS #01 project. The goal is an accessible, responsive personal portfolio with three interface languages, a single-page structure, and static deployment on a free InfinityFree subdomain over HTTPS.

## Before implementing

- Read the relevant [requirements and acceptance criteria](docs/01-requirements-and-agile-plan.md), [content inventory and privacy rules](docs/02-content-inventory-privacy-and-ethics.md), and [software design](docs/03-software-design.md). Follow the [sitemap](docs/diagrams/portfolio-sitemap.mmd), [UML diagrams](docs/diagrams/), and [wireframes](docs/wireframes/). Preserve approved decisions and section anchors unless the requirements are explicitly updated.
- Use semantic HTML5, maintainable CSS3, and vanilla JavaScript. Keep structure and default content in HTML, styling in CSS, behavior in JavaScript, and translations in the shared dictionary. A backend, authentication, database, framework, or dependency requires a documented reason and owner approval. Keep generated build files out of the source tree.

## Localization, navigation, and accessibility

- Save files as UTF-8. Cover all visible content, controls, any validation messages, accessibility labels, and metadata in English, Kazakh, and Russian. Use English as the initial default. Set the document's `lang` to `en`, `kk`, or `ru` for the active language.
- Keep all eight section anchors stable across languages. When switching language, preserve the current logical section and its reading position as closely as possible, and keep focus on the language control. Store only the supported language code in `localStorage`. Fall back to English when the saved language is missing, invalid, or unreadable. The current selection still applies if saving fails.
- Use keyboard-operable controls, visible focus, meaningful alt text, descriptive labels, and a logical heading order. Meet the approved contrast targets of 4.5:1 for normal text and 3:1 for large text.
- Support 320–1440 CSS pixels without horizontal overflow. Check 320, 375, 768, 1024, and 1440 CSS pixels and test the navigation transition around 900 CSS pixels with the longest localized labels.

## Content, privacy, and licensing

- Publish only verified, owner-approved content. Never invent experience, achievements, skills, projects, or qualifications. Email publication requires explicit owner approval.
- Exclude private information, GPAs, grades, numerical IELTS results, private documents, phone numbers, home addresses, credentials, secrets, and internal QA or client materials. Review the exact files before any public upload, including files proposed for a public repository. Keep internal planning documents and raw assets out of the website deployment.
- Use images and other assets only when rights and any required consent are documented. Check backgrounds and metadata for identifying information. Validate external destinations and use `rel="noopener"` when opening a new tab.

## Change workflow

1. Identify the relevant requirement and acceptance criteria. Make a small, focused change within the requested scope.
2. Read and understand AI-generated code before relying on it. Review the diff for correctness, maintainability, privacy, and unrelated changes.
3. Run relevant tests and manual browser checks. For navigation or localization changes, check keyboard access, deep links, language switching from an interior section, and storage fallback. Check affected layouts in Chrome, Firefox, and Edge.
4. Document meaningful decisions and report the checks actually run, their results, and any remaining work. Claim a test passed only if it was executed.
