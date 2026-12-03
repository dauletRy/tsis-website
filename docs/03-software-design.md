# T3 — Software design and UML

**Project** Ryskul Daulet — Personal Portfolio
**Status** Design documentation complete — ready for implementation.
**Distribution** Internal project documentation

## 1.1 Project design overview

The Personal Engineering Journal presents Ryskul Daulet as a third-year Information Systems student at Kazakh-British Technical University (KBTU) and an aspiring Machine Learning Engineer. A portrait and short introduction establish his identity. Coursework, technical knowledge and a distinct a1qa internship entry give recruiters and other visitors clear routes into the material. An editorial heading rail, generous whitespace, concise fact cards and restrained accents give the portfolio a consistent visual hierarchy. The mobile layout places the introduction and actions first and keeps every section in reading order.

Use a warm off-white background, dark charcoal type, restrained cobalt links and actions, and a system sans-serif stack with Kazakh and Russian Cyrillic coverage. Keep motion to brief transitions and respect reduced-motion preferences. The proposed colors were checked using relative luminance. Final text, control and focus states require verification during implementation. [WCAG 2.2 contrast minimum](https://www.w3.org/WAI/WCAG22/Understanding/contrast-minimum.html)

| Foreground / background | Contrast | Proposed use |
|---|---:|---|
| Charcoal `#20252E` / off-white `#F7F6F2` | 14.22:1 | Primary text |
| Cobalt `#355CDE` / off-white `#F7F6F2` | 5.20:1 | Links and focus outlines on the main surface |
| White `#FFFFFF` / cobalt `#355CDE` | 5.62:1 | Primary action label |
| Charcoal `#20252E` / highlight `#CFE9E3` | 12.02:1 | Text on the secondary highlight |
| Muted `#697386` / off-white `#F7F6F2` | 4.42:1 | Below the 4.5:1 normal-text target |
| Proposed darker muted `#535E70` / off-white and highlight | 6.06:1 and 5.13:1 | Secondary text on both surfaces |
| Border `#E4E2DC` / off-white `#F7F6F2` | 1.20:1 | Decorative rules only |

Use an underline or another non-color cue for inline links, a visible outline for focus, and a visible and programmatic selected state for language. T1 requires at least 4.5:1 for normal text and 3:1 for large text.

## 1.2 System architecture

InfinityFree will serve the website as static files over HTTPS on a free subdomain. Semantic HTML5 renders the default content, landmarks, headings and native anchor links. CSS3 controls layout, typography, responsive behavior and focus styling. Vanilla JavaScript enhances the mobile menu, applies translations and reads or writes the language preference. HTML and section navigation remain usable with JavaScript disabled, with the default language and an expanded navigation list as the fallback. The browser follows approved external links as ordinary navigations.

Optimize local images, reserve their dimensions and lazy-load below-the-fold images. Keep runtime dependencies to the public files documented here. Later acceptance testing covers Chrome, Firefox and Edge and the T1 mobile Lighthouse target of 85 or higher. [T1 requirements](01-requirements-and-agile-plan.md)

The use-case diagram shows the Visitor's relationship to the portfolio and the available actions, including browsing, changing language and following approved links. [Use-case diagram](diagrams/portfolio-use-case.puml)

The component diagram shows which static files InfinityFree serves over HTTPS, how they depend on one another, and how the browser uses its Web Storage API for the language preference. GitHub, Telegram and YouTube are external destinations. The component diagram fulfills the detailed T3 assignment requirement. [Component diagram](diagrams/portfolio-components.puml)

The activity diagram follows language selection from startup through preference validation, translation, section and focus restoration, and a failed storage write. It was added to satisfy the approved T1 BL-06 acceptance condition for a language-switching activity diagram and illustrates the design described in §1.6 and §1.7. [Language activity diagram](diagrams/portfolio-language-activity.puml) · [T1 requirements and backlog](01-requirements-and-agile-plan.md)

## 1.3 Proposed file structure

```text
project/
├── index.html
├── assets/
│   ├── css/
│   │   └── styles.css
│   └── js/
│       ├── main.js
│       └── translations.js
├── images/
│   └── [individually approved web-ready files]
├── docs/       [internal design, rights and review records]
└── evidence/   [internal test and submission evidence]
```

At deployment, place `index.html`, `assets/` and individually cleared images in the InfinityFree website document root using relative paths. Review the exact upload list. Keep the original image inventory, restricted images, `docs/` and `evidence/` outside public deployment. The tree is a future layout.

## 1.4 Page and component structure

The header combines owner branding, global navigation and a language selector. The hero is the Home section. It contains the page heading, professional direction, introduction, approved portrait when available, and links to Experience and Contact. Section headings form a consistent outline. Cards group courses, tools or interests where grouping improves scanning. The footer repeats the brand, provides a Home link and repeats approved GitHub and Telegram links.

The desktop layout reference is 1440 CSS pixels. The mobile layout reference is 375 CSS pixels. The editable diagrams.net mobile wireframe includes a separate view of the expanded menu. The Markdown versions document layout and interaction behavior in text. [Desktop diagrams.net](wireframes/desktop-wireframe.drawio) · [Desktop Markdown](wireframes/desktop-wireframe.md) · [Mobile diagrams.net](wireframes/mobile-wireframe.drawio) · [Mobile Markdown](wireframes/mobile-wireframe.md)

| Section and fragment | Content design and source |
|---|---|
| Home · `#home` | Name, professional direction and brief introduction. Place for a cleared owner portrait. CI-01, CI-02, CI-14 |
| About · `#about` | Short personal profile and spoken-language profile. Turkish is a spoken-language entry. CI-01, CI-08 |
| Education · `#education` | KBTU, third-year Information Systems, Taraz Bilim-Innovation Lyceum (2019–2024), and Altyn Belgi as text. CI-02–CI-04, CI-18 |
| Technical Background · `#technical-background` | Completed coursework and reviewed QA knowledge, methods, tools and skills. Selected Projects contains FineBank with a public repository link and Customer Churn Prediction with a verified dataset citation and separate EDA contribution. CI-05, CI-07, CI-19–CI-23, CI-25 |
| Experience · `#experience` | Separate entry for QA Engineer Intern at a1qa, June–July 2026, online. Include only the owner-approved factual summary. CI-06, CI-19–CI-22 |
| Interests · `#interests` | Rubik’s cube, chess, fitness, reading, recreational volleyball and school dance. Use cleared photos and approved Telegram and YouTube links. CI-09–CI-11, CI-15, CI-16 |
| Future Goals · `#future-goals` | Machine learning career direction based on the owner's stated goal. CI-01 |
| Contact · `#contact` | Confirm and approve GitHub and Telegram before release. Withhold the email address and link pending explicit approval. CI-10, CI-12, CI-13 |

## 1.5 Navigation mechanism

The portfolio uses single-page anchor navigation. Each section has a stable, language-independent fragment ID. Native links support keyboard activation, sharing a section URL and browser history. A skip link leads to the main content. The responsive navigation breakpoint is approximately 900 CSS pixels. At or above the breakpoint, the header shows all eight links and allows wrapping. Below it, a disclosure button controls the navigation links in document flow and exposes the expanded state. Selecting a destination closes the menu and moves focus to its heading. Escape closes the menu and returns focus to the menu control. Preserve visible focus and allow labels to wrap. Verify the longest localized labels around the breakpoint and test at 320, 375, 768, 1024 and 1440 CSS pixels.

## 1.6 Multilingual architecture

English is the initial website language. Kazakh and Russian are also available. Use one dictionary in `translations.js`, keyed by `en`, `kk` and `ru`. EN, KZ and RU are the visible selector labels, with localized accessible names. Stable translation keys cover headings, prose, cards, navigation, CTA and link labels, menu and accessibility labels, informative alt text, title and description. Stable IDs and verified destination URLs are shared across locales. Review the three key sets and the meaning of each approved translation before release.

Serve the initial English content in HTML and keep it synchronized with the dictionary. At startup, apply any valid saved language and honor the URL fragment after translated content settles. For a visitor-initiated switch, identify the current logical section from the reading position and capture its heading's viewport offset. Inside Selected Projects, use the subsection or current card heading as the reference. Update the content and document's `lang` attribute in place, then restore the heading's position where possible after text reflows. Preserve focus on the language control and leave browser history intact. Test language changes from an interior section where the visitor has scrolled away from the last selected anchor.

## 1.7 Storage approach

A backend database is unnecessary. The browser's `localStorage` stores only the selected language code (`en`, `kk` or `ru`) on the portfolio origin. Validate the value before use. Missing, invalid or unreadable values fall back to English. If a write fails, the chosen language still applies in the current document and can be selected again on a future visit. Store no personal information or tracking identifiers.

## 1.8 Asset management and licensing

The owner supplies real personal photographs. Verify the photographer's rights, permission, identifiable third-party consent, backgrounds and metadata before exporting web-ready copies. Prefer original CSS or SVG for simple graphics and record the source, rights holder, license and attribution for any third-party asset. Provide approved localized alt text for informative images. Use a text-first layout when a photo is unavailable. Keep the dance performance as an external YouTube link, with downloading, re-upload and embedding excluded. Exclude private certificates, academic document scans and screenshots from internship work. [T2, asset and publication rules](02-content-inventory-privacy-and-ethics.md)

## 1.9 Security and privacy by design

Serve the site and local assets over HTTPS. Keep credentials, API secrets and private records out of all public files, including scripts and metadata. Check approved external destinations and linked profiles before release. Use descriptive labels and `rel="noopener"` whenever a link opens a new tab. The design uses local assets, ordinary external links and a browser-only language setting. Its scope excludes forms, analytics and tracking.

Review publication against T2, including both GPAs, other academic grades, the numerical IELTS score, phone number, home address, private identifiers, document scans and confidential internship materials. Internship publication is limited to the approved factual summary. Verify that any eventual privacy wording describes the actual hosting behavior and external services. [T2, privacy and ethics](02-content-inventory-privacy-and-ethics.md)

## 1.10 Design decisions and trade-offs

| Decision | Reason | Benefits | Limitations and trade-offs | Related requirements |
|---|---|---|---|---|
| Use a static website in place of a backend application. | The portfolio presents information and sends visitors to approved links. | Simple HTTPS deployment, few runtime dependencies, and familiar files for maintenance. | Content changes require editing and uploading files. Dynamic processing and server-side management are outside scope. | FR-01, FR-09, NFR-04–NFR-07 |
| Use a single page with native anchors. | The eight sections form one personal profile and can share a common reading order. | Low navigation friction, shareable section links and a common layout across languages. | Longer pages need careful image loading, wrapping and scroll positioning. Search metadata is shared by all sections. | FR-02, FR-03, FR-05, FR-10, NFR-01, NFR-02, NFR-06 |
| Store the language code in browser localStorage in place of server-side preference storage. | A preference can persist on the same browser origin with a single value. | Simple repeat visits and no account or server dependency. | Preferences are browser- and origin-specific. Clearing or blocking storage removes persistence. Visitors need JavaScript to switch language. | FR-04, FR-05, NFR-03, NFR-04, NFR-07 |

## 1.11 Requirements traceability

| Design component or artifact | T1 functional requirements | T1 non-functional requirements | T1 user stories |
|---|---|---|---|
| Sitemap, header, navigation and stable fragments | FR-02, FR-03, FR-10 | NFR-01, NFR-02 | US-02, US-08 |
| Desktop and mobile wireframes, Home, content cards and footer | FR-01–FR-04, FR-06–FR-10 | NFR-01, NFR-02, NFR-04, NFR-08 | US-01, US-02, US-04–US-08 |
| Use-case diagram and visitor paths | FR-01–FR-09 | NFR-02, NFR-03, NFR-05 | US-01–US-07 |
| Component diagram, static runtime and release layout | FR-03–FR-05, FR-08–FR-10 | NFR-04–NFR-08 | US-02, US-03, US-06–US-08 |
| Language activity diagram, section and focus restoration, and storage fallback | FR-04, FR-05 | NFR-02–NFR-04, NFR-07 | US-03 |
| Selector, dictionary, localized metadata and language preference | FR-04, FR-05, FR-10 | NFR-02–NFR-04, NFR-07, NFR-08 | US-03, US-08 |
| Education, internship, interests and privacy-reviewed assets and links | FR-02, FR-06–FR-10 | NFR-02, NFR-04–NFR-06 | US-04–US-07 |

## 1.12 Design review checklist

- [x] T1 and T2 statuses record Checkpoint #01, and the checkpoint log records the outcome and feedback status.
- [x] All eight section names and fragment IDs agree across the architecture, sitemap and visual wireframes. [Sitemap](diagrams/portfolio-sitemap.mmd)
- [x] Desktop and mobile layouts show the approved sections, navigation, language controls, image placeholders and footer in both editable visual and text formats. [Desktop diagrams.net](wireframes/desktop-wireframe.drawio) · [Desktop Markdown](wireframes/desktop-wireframe.md) · [Mobile diagrams.net](wireframes/mobile-wireframe.drawio) · [Mobile Markdown](wireframes/mobile-wireframe.md)
- [x] Three editable UML sources cover visitor behavior, static architecture and language switching, including section and focus restoration and storage failure. [Use-case](diagrams/portfolio-use-case.puml) · [Component](diagrams/portfolio-components.puml) · [Language activity](diagrams/portfolio-language-activity.puml)
- [x] Owner decisions are recorded for the three interface languages, the default language, navigation breakpoint, layout reference widths, static HTML5/CSS3/vanilla JavaScript architecture, single-page anchor navigation and language-code-only storage.
- [x] Architecture covers navigation, localization, storage, assets, privacy and T1 traceability. All three architecture decisions include their trade-offs in §1.10.
- [x] The design follows T1 requirements and T2 publication restrictions. The approved baseline and content inventory are unchanged.

| Artifact | Source-level verification | Successful visual rendering | Manual owner inspection |
|---|---|---|---|
| [Use-case diagram](diagrams/portfolio-use-case.puml) | Verified editable PlantUML source | Owner reported rendering. No rendered output supplied for verification. | No separate inspection reported |
| [Component diagram](diagrams/portfolio-components.puml) | Verified editable PlantUML source | Owner reported rendering. No rendered output supplied for verification. | No separate inspection reported |
| [Language activity diagram](diagrams/portfolio-language-activity.puml) | Verified editable PlantUML source | Owner reported rendering. No rendered output supplied for verification. | No separate inspection reported |
| [Sitemap](diagrams/portfolio-sitemap.mmd) | Verified editable Mermaid source and eight anchors | Owner reported rendering. No rendered output supplied for verification. | No separate inspection reported |
| [Desktop diagrams.net wireframe](wireframes/desktop-wireframe.drawio) | Verified editable XML, 1440 CSS pixel reference and navigation anchors | No rendered output supplied for verification | Owner reported manual inspection |
| [Mobile diagrams.net wireframe](wireframes/mobile-wireframe.drawio) | Verified editable XML, 375 CSS pixel reference and expanded-menu anchors | No rendered output supplied for verification | Owner reported manual inspection |
| [Desktop Markdown wireframe](wireframes/desktop-wireframe.md) | Verified text layout and eight section labels | Text companion | No inspection reported |
| [Mobile Markdown wireframe](wireframes/mobile-wireframe.md) | Verified text layout and eight section labels | Text companion | No inspection reported |

### Implementation and release checks

- [ ] Verify the longest localized labels around the approximately 900 CSS pixel breakpoint and check final visual styles against the contrast and focus requirements.
- [ ] Final three-language copy review, internship wording approval, project verification, photo clearance and link review. Email remains conditional on explicit approval.
- [ ] Test viewport widths, keyboard navigation, language switching, storage fallback, browser compatibility, privacy, performance and HTTPS before release.
