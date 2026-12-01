# T1 — Requirements baseline and Agile plan

**Status**
Teacher Checkpoint #01 — Approved on December 2, 2026.

## 1. Project overview

**Ryskul Daulet — Personal Portfolio** is an individual TSIS #01 project. Its purpose is to present the owner as an Information Systems student at Kazakh-British Technical University (KBTU) and an aspiring Machine Learning Engineer. Visitors should be able to understand his background, find approved work and interests, and reach him through approved contact links.

The audience includes recruiters and potential employers, software engineers and technical communities, university instructors and classmates, and other visitors interested in the owner’s background. The main objectives are accurate content, equivalent access in Kazakh, Russian and English, usability on desktop and mobile, and public delivery over HTTPS.

## 2. Scope

- **In scope.** Personal introduction, education, completed subjects and technical background, experience and projects, hobbies and achievements, language information, future career goals, contact links, three-language support, responsive design, accessibility and privacy protection.
- **Out of scope.** Authentication, database and backend, admin dashboard, user registration, private photo gallery, backend-dependent contact form and unnecessary analytics or tracking.

## 3. Constraints and risks

- This is an individual student assignment due **December 6, 2026, at 23:59:59**. The student uses Asia/Almaty for planning. The official course submission time zone still needs confirmation.
- Deploy on InfinityFree using a free subdomain and HTTPS. Paid hosting is outside scope. Allow time to verify the live homepage, assets and certificate.
- Kazakh, Russian and English are mandatory. Review all essential copy, labels and metadata before testing. Test desktop and mobile layouts explicitly.
- Publish only accurate, approved personal information and assets with documented rights. Missing QA details, project links or photo permissions may delay the affected content. See [T2](02-content-inventory-privacy-and-ethics.md).
- The student must inspect, understand and verify all AI-generated code.
- The proposed architecture is a static site using semantic HTML, CSS and vanilla JavaScript, with content and translations maintained separately from presentation. This is a design proposal.

## 4. Functional requirements

| ID | Requirement |
|---|---|
| FR-01 | Display the owner's name, professional identity and introduction. |
| FR-02 | Provide eight sections: Home introduction, About, Education, Technical Background, Experience, Interests, Future Goals and Contact. |
| FR-03 | Provide working navigation between all main sections. |
| FR-04 | Support Kazakh, Russian and English for essential content and interface elements. |
| FR-05 | Allow language switching without losing the visitor's current section. |
| FR-06 | Display accurate educational background and achievements. |
| FR-07 | Present completed subjects, technical knowledge and verified project links. |
| FR-08 | Present personal interests and approved multimedia links. |
| FR-09 | The system shall provide working links to owner-approved professional and contact channels, including GitHub and Telegram. An email link shall be included only after explicit owner approval. |
| FR-10 | Provide meaningful page metadata, accessible images and descriptive navigation labels. |

## 5. Non-functional requirements

| ID | Area | Target |
|---|---|---|
| NFR-01 | Responsiveness | No horizontal overflow at viewport widths of 320, 375, 768, 1024 and 1440 CSS pixels. |
| NFR-02 | Accessibility | All interactive controls work by keyboard and show visible focus. Informative images have meaningful alt text. Text contrast is at least 4.5:1 for normal text and 3:1 for large text. |
| NFR-03 | Localization | All essential visible content is available in all three languages. |
| NFR-04 | Privacy | Exclude both university and school GPAs, academic grades, the numerical IELTS result, document scans, home address, phone number and private internship materials from public content and deployment assets. Apply the publication rules in [T2](02-content-inventory-privacy-and-ethics.md). |
| NFR-05 | Security | Serve the public site over HTTPS, expose no credentials or API secrets, and validate external destinations. Use `rel="noopener"` for links that open a new tab. |
| NFR-06 | Performance | Optimize images, lazy-load images below the fold and exclude unnecessary external scripts. Target a Lighthouse mobile performance score of at least 85. |
| NFR-07 | Maintainability | Separate content and translations from presentation, maintain a clear file structure and document project setup. |
| NFR-08 | Compatibility | No major functional problems in current Chrome, Firefox and Edge. Verify navigation, language switching and contact links in each. |

## 6. User stories and acceptance criteria

| User story | Acceptance criterion | Related requirements |
|---|---|---|
| US-01: Visitor understands the owner's identity. | AC-01: Given the visitor opens the homepage, when the page finishes loading, then the visitor sees the owner's name, professional role and introduction. | FR-01 |
| US-02: Visitor navigates sections. | AC-02: Given the portfolio is loaded, when the visitor activates a navigation item, then the corresponding section becomes accessible. | FR-02, FR-03, FR-10, NFR-02 |
| US-03: Visitor selects a language. | AC-03: Given the portfolio is displayed in one language, when the visitor selects another supported language, then all essential visible content changes to that language. | FR-04, FR-05, NFR-03 |
| US-04: Visitor reviews education. | AC-04: Given the portfolio is loaded, when the visitor opens Education, then KBTU, Information Systems and previous school information are displayed accurately. | FR-06, NFR-04 |
| US-05: Visitor reviews technical background. | AC-05: Given the visitor opens Technical Background, when the section is displayed, then relevant completed subjects, verified skills and available verified project links are shown. | FR-07 |
| US-06: Visitor reviews interests. | AC-06: Given the visitor opens Interests, when the section is displayed, then approved photographs and relevant external media links are accessible. | FR-08, FR-10, NFR-02, NFR-04 |
| US-07: Visitor contacts the owner. | AC-07: Given the visitor opens Contact, when the visitor selects an owner-approved contact link, then the correct destination opens. | FR-09, NFR-04, NFR-05 |
| US-08: Visitor uses mobile layout. | AC-08: Given the portfolio is loaded in a browser, when it is displayed at each viewport width specified in NFR-01, then navigation, content and images remain usable without horizontal overflow. | NFR-01, NFR-02, NFR-08 |

For FR-05, switch among all three languages from an interior section and verify that the same logical section remains in view after each switch.

For FR-09 and AC-07, verify the approved GitHub and Telegram destinations. Verify the email link only if the owner explicitly approves publication. Otherwise, confirm that the website omits the email address and link.

## 7. Prioritized Agile backlog

Iteration 1 runs December 2–3, 2026. Iteration 2 runs December 4–6, 2026. The optional visual work is the only item marked Could.

| Backlog ID | Description | Priority | Related requirement IDs | Iteration | Acceptance condition | Status |
|---|---|---|---|---|---|---|
| BL-01 | Requirements baseline and Agile plan | Must | FR-01–FR-10, NFR-01–NFR-08 | 1 | Owner reviews scope, IDs, criteria and schedule. | Draft |
| BL-02 | Content inventory | Must | FR-01, FR-04, FR-06–FR-10, NFR-03 | 1 | T2 records sources, language status and pending content. | Draft |
| BL-03 | Privacy and rights review | Must | FR-08, FR-09, NFR-04, NFR-05 | 1 | Owner reviews publication classifications, approvals and asset permissions. | Draft |
| BL-04 | Sitemap | Must | FR-02, FR-03 | 1 | Map all eight sections and their navigation targets, including the Home introduction. | Planned |
| BL-05 | Desktop and mobile wireframes | Must | FR-03, FR-04, NFR-01, NFR-02 | 1 | Both layouts show section order, navigation and language controls. | Planned |
| BL-06 | UML diagrams | Must | FR-03–FR-05, NFR-07 | 1 | Use-case and activity diagrams cover visitor actions and language switching. | Planned |
| BL-07 | Architecture | Must | FR-04, FR-05, NFR-05, NFR-07 | 1 | Document file responsibilities, translation handling and static deployment. | Planned |
| BL-08 | Implement portfolio and navigation | Must | FR-01–FR-03, FR-06–FR-10 | 2 | All eight sections render, including the Home introduction, and navigation targets work. | Planned |
| BL-09 | Implement multilingual support | Must | FR-04, FR-05, NFR-03, NFR-07 | 2 | Essential content is equivalent across languages and switching preserves the current section. | Planned |
| BL-10 | Implement responsive and accessible layouts | Must | FR-10, NFR-01, NFR-02 | 2 | Layout meets all five width targets and the keyboard, focus and contrast criteria. | Planned |
| BL-11 | Test content, browser behavior and performance | Must | FR-01–FR-10, NFR-01–NFR-08 | 2 | Record acceptance outcomes, browser versions and Lighthouse mobile score. | Planned |
| BL-12 | Review AI-assisted code | Must | NFR-04–NFR-07 | 2 | Student explains the AI-assisted changes, checks behavior and records any corrections. | Planned |
| BL-13 | Deploy over HTTPS | Must | FR-03, FR-09, NFR-05 | 2 | Free InfinityFree URL loads with valid HTTPS and working navigation, assets and approved links. | Planned |
| BL-14 | Final report and evidence | Must | NFR-01–NFR-08 | 2 | Report records requirements coverage, test evidence, AI review and the live URL. | Planned |
| BL-15 | Add optional original illustrations | Could | FR-10, NFR-02, NFR-06 | 2 | Any added illustration has a recorded source and appropriate accessible treatment. | Planned |

## 8. Definition of Done

- All Must items have acceptance evidence. All functional requirements and AC-01 through AC-08 pass, including the FR-05 section-preservation check.
- All five viewport widths pass without horizontal overflow. Keyboard, focus, alt text, contrast and browser checks meet their specified targets.
- The owner approves essential content in all three languages and clears each published contact link and asset. Working, approved GitHub and Telegram links satisfy the contact requirement when the owner withholds email approval. The release is checked for restricted information and secrets against [T2](02-content-inventory-privacy-and-ethics.md).
- Lighthouse mobile performance reaches at least 85. Record the tested URL, date, score and browser versions alongside the compatibility results.
- Setup documentation and separate translation content are present. The student records the AI code review.
- The InfinityFree free subdomain serves the public site over valid HTTPS. A live smoke test covers the homepage, assets, language controls, navigation and contact links. The final report includes the URL and supporting evidence.
