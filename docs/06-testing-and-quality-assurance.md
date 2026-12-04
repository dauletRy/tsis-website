# T6 — Testing, security and quality

**Test date:** 4 December 2026 (UTC+05:00)

**Baseline:** `83d0d5d` (local `main` matched `origin/main` at the start). The final local test build includes two accessibility label fixes made during T6.

**Environment:** Windows, locally served static portfolio on `127.0.0.1`. The test server served an explicit runtime allowlist.

**Milestone status:** Local verification is documented. The owner confirmed that the Chess.com link opened in a normal browser, reported an overall pass for a friend's usability check, and confirmed that the public HTTPS homepage displays the portfolio without an observed hosting error. A residual Git-history privacy risk remains.

## 1. Assignment scope and test strategy

Both local copies of the original Lesson 14 TSIS #01 assignment say on PDF page 29 that Task #06 calls for suitable automated checks, manual user testing with at least one other person, evidence and defect/correction records, and a security and dependability review covering HTTPS, input validation, secret handling, authentication if applicable, graceful failure, and source backup. The original slide sets no numerical test-case minimum. This report follows the requested detailed case coverage and the approved requirements and acceptance criteria in [T1](01-requirements-and-agile-plan.md). T1 also sets a mobile Lighthouse performance target of 85 or higher. The privacy baseline is [T2](02-content-inventory-privacy-and-ethics.md) and the design baseline is [T3](03-software-design.md).

The existing selector screenshot shows the Kazakh selector and mobile header. The editorial desktop, tablet, and mobile captures provide visual comparison material. These captures do not establish browser versions, interaction outcomes, or storage behavior for T6. I found no separate prior browser-run log in the evidence directories. The T6 outcomes below come from fresh execution.

Chrome and Edge used Playwright. Firefox used the installed browser through WebDriver BiDi. Tests combined native keyboard and pointer actions, DOM assertions, controlled failure injection, local accessibility and performance audits, and public HTTPS requests to existing outbound destinations. The independent usability exercise and live InfinityFree checks are separate cases.

### Evidence index

| Evidence | Local artifact |
|---|---|
| E1 — Chrome and Edge before fixes and final retest | Initial run · Retest |
| E2 — Firefox before fixes and final retest | Initial run · Retest |
| E3 — Browser-width-language rows | Chrome · Edge · Firefox |
| E4 — Current page captures | Desktop EN · Tablet KK · Mobile RU · Keyboard focus |
| E5 — Accessibility and graceful failure | Initial axe findings · Final axe results · Keyboard and failure log |
| E6 — Source, localization, privacy and contrast | Static checks and ratios |
| E7 — Outbound destination checks | HTTP results |
| E8 — Historical photo accessibility | Header-only check |
| E9 — Backup and recovery | Restore and image hashes · Accessibility patch restore · Recovered browser smoke test |
| E10 — Performance | Lighthouse summary · Local Lighthouse JSON |

The evidence labels above identify instructor-review material kept locally. The T6 logs, scripts, captures, image backup, and recovery patch are in ignored `test-results/t6/`, separate from the website files. The scripts are runnable with the local QA tools used here. The portfolio gained no runtime dependencies.

## 2. Requirements traceability

| Requirement | Requirement description | Test case | Method | Expected result | Actual result | Status | Evidence |
|---|---|---|---|---|---|---|---|
| FR-01 | Show owner identity, role and introduction | TC-01 | Browser content check | Home presents approved profile | Profile and introduction visible | Pass | E5 |
| FR-02 | Provide the eight named main sections | TC-02 | Browser and DOM | All eight anchors exist and work | All eight were reached | Pass | E1, E2 |
| FR-03 | Provide working section navigation | TC-02, TC-03 | Keyboard, mobile menu and history | Correct section, focus and history | Anchor, menu and history checks passed | Pass | E1, E2 |
| FR-04 | Support English, Kazakh and Russian | TC-04, TC-05, TC-16 | Browser switching, storage and dictionary check | Complete interface in all three languages | 156 keys per locale and live updates passed | Pass | E1, E2, E6 |
| FR-05 | Preserve the current section when switching languages | TC-06 | Browser scroll and focus assertions | Reading section, fragment and selector focus survive | Desktop and mobile project positions stayed in tolerance | Pass | E1, E2 |
| FR-06 | Show accurate education and achievements | TC-01 | Compare rendered content with approved inventory | Approved education and achievement entries visible | Both education entries and Chess.com rating present | Pass | E5, T2 |
| FR-07 | Show verified knowledge, coursework and project links | TC-01, TC-07, TC-08 | Browser content and destination checks | Coursework and approved source links work | Coursework, FineBank and UCI confirmed | Pass | E1, E5, E7 |
| FR-08 | Show interests and approved multimedia links | TC-09, TC-14, TC-20 | Browser and HTTP checks | Galleries and media links are usable | Gallery passed. The owner confirmed the Chess.com profile opened in a browser after the automated client received HTTP 403 | Pass for checked scope | E1, E2, E7 |
| FR-09 | Provide owner-approved contact links, including email only with consent | TC-12, TC-20 | Browser, clipboard and HTTP | Approved Gmail, GitHub and Telegram destinations work | Gmail URI and clipboard verified. GitHub and Telegram returned HTTP 200 | Pass for checked scope | E1, E2, E7, T2 |
| FR-10 | Provide metadata, accessible images and navigation labels | TC-09, TC-16, TC-17 | Browser, source and axe-core | Localized alternatives, metadata and descriptive labels | Matched all locales after fixing two contact labels | Pass on retest | E1, E5, E6 |
| NFR-01 | Avoid horizontal overflow at required widths | TC-11 | Responsive browser matrix | No overflow, collisions or clipped tested headings | 81 browser-language-width combinations passed | Pass | E3, E4 |
| NFR-02 | Keyboard access, visible focus, alt text and sufficient contrast | TC-09, TC-10, TC-15, TC-17, TC-18 | Keyboard, axe-core and sampled contrast | Controls work and meet checked accessibility criteria | Keyboard passed. Axe found zero violations after fixes in the tested states | Pass on retest for checked scope | E1, E2, E4–E6 |
| NFR-03 | Localize essential visible content | TC-04, TC-16, TC-17 | Dictionary and rendered interface checks | Matching keys and translated content | 156 keys per language, including dynamic labels | Pass | E1, E2, E6 |
| NFR-04 | Exclude restricted data from public content and deployment | TC-21, TC-22 | Source review, allowlist review and Git history review | Current runtime and public source exclude restricted material | The ten-file upload allowlist excludes restricted material. Two originals remain accessible through older public Git commits | Pass for current runtime. Residual Git-history privacy risk | E6, E8, E9, §6 |
| NFR-05 | HTTPS, no secrets, and safe external links | TC-07, TC-08, TC-20–TC-22, TC-26 | Browser, public HTTP, source and Git checks | Safe link handling, no secrets and a valid release URL | Safe new-tab links and source scan passed. The owner confirmed Chess.com in a normal browser and the live HTTPS homepage in a smoke test | Pass for checked scope | E1, E6–E9, §9 |
| NFR-06 | Load local assets efficiently and reach mobile Lighthouse ≥85 | TC-14, TC-24 | Browser and Lighthouse | Gallery assets resolve, mobile score meets target | Local asset checks passed and the local mobile Lighthouse score was 97 | Pass locally. Hosted Lighthouse and network trace not captured | E1, E2, E10 |
| NFR-07 | Separate content, style, translations and behavior | TC-16, TC-23 | Source and recovery checks | Source can be restored and translated independently | Git archive, image backup and accessibility patch restored successfully | Pass | E6, E9 |
| NFR-08 | Support Chrome, Firefox and Edge | TC-11, TC-13 | Three-browser executions | Primary navigation, language and contact behavior work | All three passed their scoped regression suite | Pass | E1–E3 |

## 3. Detailed test cases and results

**Preconditions used below:** **L** = final T6 build on a loopback server with the six selected images; **K** = start with no stored language when stated; **B** = browser network access when stated; **G** = local Git baseline available. Each row is counted once. Browser/viewport combinations are separate evidence rows, not extra test cases.

| Test | Requirements | Preconditions | Steps | Expected result | Actual result | Status | Evidence |
|---|---|---|---|---|---|---|---|
| TC-01 — Identity and academic content | FR-01, FR-06, FR-07; AC-01, AC-04, AC-05 | L, English, approved T2 inventory | Load Home. Read the name, role and intro. Inspect both education entries, coursework and the achievement cards. | Owner identity and approved education, achievement and technical content are visible. | Identity, two education entries, seven coursework entries and Chess.com rating were verified in the rendered page. Both project cards are present. | Pass | E5, E1 |
| TC-02 — Main anchors and history | FR-02, FR-03; AC-02 | L, desktop navigation | Load the site, activate each of the eight header links, then use Back and Forward. Check the resulting fragment and section. | Each link resolves to its section and native history steps through fragment navigation. | All eight anchors and history passed in Chromium. Firefox also verified history on the Interests/Technical Background route. | Pass | E1, E2 |
| TC-03 — Mobile menu | FR-03, NFR-01, NFR-02; AC-02, AC-08 | L, 375 px | Tab to the toggle. Open it, check expanded state, select a section. Reopen and press Escape. | Valid state, visibility, section navigation and focus restoration. | Open, navigation close, Escape and focus return passed on the mobile layout. | Pass | E1, E2 |
| TC-04 — Interface language changes | FR-04, NFR-03; AC-03 | L | Use the language radios to choose English, Kazakh and Russian. Compare the rendered project and interface labels and document language. | Selected language is applied immediately with the matching control state. | All three language states and translated project strings passed. Keyboard radio switching was exercised in Chromium. | Pass | E1, E2 |
| TC-05 — Persistence and storage fallback | FR-04, NFR-03 | L, K, browser storage overrides available | Select another locale and reload. Inject an invalid stored code and reload. Simulate read/write exceptions and check default English and continued switching. | Valid selections persist. Missing, invalid or inaccessible storage falls back to English; a blocked write still permits switching. | Persistence and invalid-value fallback passed in all three browsers. Storage exceptions were exercised in Chromium. | Pass | E1, E2 |
| TC-06 — Reading position and focus | FR-05; AC-03 | L, Technical Background fragment | Scroll to Selected Projects and then the churn card. Switch languages from the sticky selector. Measure the headings and compare the fragment and focus. | Same logical subsection/card stays in view and URL/focus remain intact. The viewport offset should stay within half a body-text line. | Chromium measured the projects heading from 103.2 to 103.1 CSS px. One Firefox run moved the churn heading 4.6 CSS px while keeping the same card and fragment. The final Firefox log uses an 8 CSS px measurement tolerance. | Pass | E1, E2 |
| TC-07 — FineBank source | FR-07, NFR-05; AC-05 | L, B | Reach the FineBank link by keyboard. Activate it in a controlled browser test. Check the new-tab opener, attributes, exact URI and live HTTP response independently. | New tab points to the repository with no opener and returns a reachable response. | Target and opener checks passed. Public GitHub response was HTTP 200. | Pass | E1, E7 |
| TC-08 — UCI dataset source | FR-07, NFR-05; AC-05 | L, B | Open churn methodology, Tab to the dataset link, check exact URI and new-tab opener in the browser and issue a separate HTTPS request. | Verified UCI dataset opens in a new tab without an opener. | Target, opener and disclosure checks passed; UCI returned HTTP 200. | Pass | E1, E7 |
| TC-09 — Photo viewer | FR-08, FR-10, NFR-02; AC-06 | L, selected images available | Open each photo with a keyboard. Compare alt text and caption with the page. Close with Escape and confirm focus returns. | Localized image content, keyboard close, restored focus. | All five triggers passed in each browser’s final gallery run. Localized alt and caption comparisons passed. | Pass | E1, E2 |
| TC-10 — Operator-directed keyboard walkthrough | FR-03, NFR-02 | L, Chrome | Use the first Tab, Enter on skip link, then navigate by Tab to project disclosure. Press Enter and Tab to the dataset link. | A visible focus cue accompanies navigation and the disclosure is keyboard-operable. | Skip link received focus and landed on main. Disclosure and dataset link were reached; focus capture saved. This was an operator-directed keystroke sequence. | Pass | E5, E4 |
| TC-11 — Responsive layout | NFR-01, NFR-08; AC-08 | L, each browser and locale | At each of the nine requested widths inspect viewport bounds, header controls, navigation, and project card columns. Check headings and primary control bounds in Chromium. | No horizontal overflow, tested text clipping, overlapping header controls or unusable card layout. | All 81 combinations passed the recorded viewport assertions. | Pass | E3, E4 |
| TC-12 — Contact and clipboard | FR-09, NFR-02; AC-07 | L, loopback clipboard, approved email | Inspect the mailto URI. Activate Copy Email by keyboard in supported contexts. Read back the value in Chromium and simulate clipboard rejection. | Exact email destination, copy feedback, and localized fallback; contact link remains usable. | Mailto URI matched. Clipboard success and rejection feedback passed; actual readback was checked in Chromium. Desktop mail-client handoff was outside this run. | Pass | E1, E2 |
| TC-13 — Browser compatibility | NFR-08 | L, Chrome, Edge and Firefox | Run the suite in each browser. Check navigation, selector, gallery, contact and browser errors at each engine’s supported scope. | No unexpected browser or runtime errors in exercised flows. | All three final runs passed. Browser versions are recorded below. | Pass | E1, E2 |
| TC-14 — Local images and assets | FR-08, FR-10, NFR-06 | L | Request assets, decode the six images in Chromium, open localized gallery images, and inspect unsolicited failed local requests. | Intended assets resolve and images display without broken references. | All six decoded, local references resolved, and no unexpected local failures were recorded. Fitness and book layout checks include representative screenshots. | Pass | E1–E4, E9 |
| TC-15 — Reduced motion | NFR-02 | L, Chromium motion emulation | Compare project entrance/hover with reduced motion enabled and with motion allowed. | Content remains available without entrance or lift under reduced motion. | Normal reveal and hover were exercised. Reduced mode suppressed the project animation and hover translation. | Pass | E1 |
| TC-16 — Dictionary key coverage | FR-04, FR-10, NFR-03, NFR-07 | Local source and L | Compare HTML i18n, meta, ARIA and alt hooks with each dictionary. Verify project values and runtime locale transitions. | Identical complete keysets for all locales. | All three dictionaries matched the 156 HTML keys. Project bindings were asserted in the browser. | Pass | E1, E2, E6 |
| TC-17 — Metadata and accessible labels | FR-10, NFR-02, NFR-03 | L, all languages | Check localized title, description, names, image alternatives and in-dialog text. Compare visible contact labels against accessible names. | Correct metadata and actionable labels, localized as needed. | Two labels initially failed axe’s label-content rule. The updated markup and Kazakh accessible name passed the final audit. | Pass on retest | E5, E6 |
| TC-18 — Automated a11y and contrast | NFR-02 | L, Chrome, axe-core 4.14.1 | Run WCAG-tag checks in each representative language/viewport and in an open gallery dialog. Review incomplete contrast and sample colors. | No confirmed failures in audited states; text samples meet contrast targets. | Zero axe violations after fixes. The sole remaining incomplete rule per page concerned the decorative chess symbol, measured at 8.13:1. Lowest sampled normal-text contrast was 4.94:1. | Pass on retest | E5, E6 |
| TC-19 — Forced degradation | NFR-05, NFR-07 | L with isolated 404 interception | Force the main script, translation script, stylesheet and one photo URL to return 404 in separate checks. Inspect semantic content and gallery closing. | Content and contact link remain available. Broken photo keeps an alternative and a way to close the dialog. | Core content and contact remained readable. The missing photo kept alt/caption and Escape restored focus. | Pass | E5 |
| TC-20 — External destination sweep | FR-08, FR-09, NFR-05 | B, unauthenticated HTTPS and normal-browser follow-up | Request each external HTTP(S) destination with redirects enabled. Compare status and final addresses. Follow up on Chess.com in a normal browser. | Approved destinations are reachable within the checked scope. | FineBank, UCI, Telegram, YouTube and GitHub profile returned HTTP 200. E7 retains the automated Chess.com client's HTTP 403. The owner confirmed that Chess.com opened in a normal browser. The YouTube check covers reachability. | Pass for checked scope, including owner-confirmed Chess.com follow-up | E7 and owner report |
| TC-21 — Current-tree privacy, static inputs and candidate boundary | NFR-04, NFR-05 | L, G, allowlisted dry run | Inspect runtime paths, approved contact, storage behavior, link rel attributes and secret/identifier patterns. Try excluded paths in the recovered candidate. | No restricted runtime content or private files; safe storage and outbound attributes. | No pattern hits in runtime. The private reference is absent from local Git refs. Candidate contains ten allowed files and excluded paths returned 404. | Pass | E6, E9 |
| TC-22 — Public Git history privacy | NFR-04, NFR-05 | G, B, public repository reachable | Inspect origin history for excluded originals. Issue unauthenticated HEAD requests for their historical copies without fetching photo bodies. | Photos excluded for privacy cannot be reached through public repository history. | Two original photos returned HTTP 200 at their historical paths. Both are absent from the current Git tree. | Residual Git-history privacy risk | E8 |
| TC-23 — Backup and isolated restore | NFR-04, NFR-07 | G, local selected images and temporary directory | Restore HEAD with Git archive. Extract a separate six-image ZIP, verify SHA-256, apply the accessibility patch, and smoke-test the isolated candidate. | Source and images recover without overwriting the working project or including private files. | HEAD, six image hashes, patch application and recovered browser smoke passed. | Pass | E9 |
| TC-24 — Local mobile performance | NFR-06 | L, local Chrome, Lighthouse mobile preset | Run performance audit over loopback; record date, URL, tool version and result. | Score at least 85 with the local build and simulated mobile settings. | Lighthouse 13.7.0 scored 97 on mobile, with 0.9 s LCP and 0 CLS, at `http://127.0.0.1:56880/` on 4 December 2026 at 00:24 UTC+05:00. | Pass | E10 |
| TC-25 — Independent participant | FR-03, FR-04, FR-06–FR-09, NFR-02 | A participant other than the developer | Use the script in §7. Observe without coaching and record outcomes and feedback. | A participant attempts the tasks and the session has a record. | The owner later reported that a friend completed a participant check and that the overall result was a pass. Only the overall outcome was reported. | Pass, owner reported | §7 |
| TC-26 — Live InfinityFree homepage | NFR-05 | Public HTTPS URL supplied in T8 | Open the public homepage over HTTPS and check that the portfolio appears. | The homepage displays the portfolio without a visible hosting error. | The owner confirmed the portfolio is fully visible over HTTPS without an observed hosting error at [the public homepage](https://ryskul-daulet.freedev.app/). | Pass — owner-confirmed live homepage smoke test | Owner report, §9 |

**Latest case totals:** 26 cases. **25 passed** (22 from the original run and three owner-reported follow-up checks for Chess.com, the participant test and the live homepage), **zero blocked**, **zero not-run**, and **one disclosed residual Git-history privacy risk** (TC-22). The original run recorded 22 Pass, 1 Fail, 1 Blocked and 2 Not Run. TC-17 and TC-18 passed after correction and retest.

## 4. Browser and responsive results

The dimensions below are CSS viewport widths. Each cell represents English, Kazakh and Russian separately. Full per-locale rows are in E3.

| Browser | Version | 320 | 375 | 768 | 899 | 900 | 1024 | 1280 | 1440 | 1920 | Total |
|---|---|---|---|---|---|---|---|---|---|---|---|
| Chrome | 158.0.8127.89 | 3/3 | 3/3 | 3/3 | 3/3 | 3/3 | 3/3 | 3/3 | 3/3 | 3/3 | 27/27 |
| Microsoft Edge | 158.0.4370.45 | 3/3 | 3/3 | 3/3 | 3/3 | 3/3 | 3/3 | 3/3 | 3/3 | 3/3 | 27/27 |
| Firefox | 151.0.3 | 3/3 | 3/3 | 3/3 | 3/3 | 3/3 | 3/3 | 3/3 | 3/3 | 3/3 | 27/27 |

The 899/900 px breakpoint and longer Kazakh and Russian labels were exercised. The matrix checks page and card bounds, project stacking, header control spacing, main heading widths and cover/contain image styling. Chromium also checks primary image/link control bounds. The photographs were checked by intrinsic decode/fetch plus representative visual captures. These are desktop-browser viewport tests with mobile-sized viewports. Physical phones and mobile browser engines were not tested.

**Submission retest (4 December 2026).** Chrome 158.0.8127.89, Edge 158.0.4370.45, and Firefox 151.0.3 passed the isolated release browser suite. The result covers 81 browser, language and viewport combinations. Firefox discarded the automation tab during sandboxed attempts. The same suite completed outside the sandbox. The retest used the local release candidate. The keyboard and forced-failure checks also passed. Axe-core 4.14.1 flagged no confirmed violations in the four sampled states, with one rule requiring manual review in each of the three page scans. Final matrix and axe evidence are retained locally.

## 5. Accessibility and defect log

The operator-directed keyboard sequence exercised Tab, Enter, Escape, skip navigation, focus rings, and the gallery close-and-return path. Browser suites compared localized alt text and viewer captions. The source check found one H1, no skipped heading depths, and resolvable ARIA ID references. The axe sweep sampled one viewport per locale and an open dialog, with WCAG 2.0–2.2 A/AA tags. It does not establish full WCAG conformance. Screen-reader speech, physical-device touch behavior, and a complete manual contrast inventory remain outside this run.

| Defect | Severity | Reproduce | Expected | Actual before fix | Status | Fix reference | Retest |
|---|---|---|---|---|---|---|---|
| T6-D01 — Unapproved originals remain in public Git history | High, privacy | Review origin image history locally and issue unauthenticated HEAD requests for the historical original portrait and withheld cube photo. | Both restricted originals are inaccessible to the public. | Both requests returned HTTP 200 even though the current tree excludes them. Photo bodies were not fetched. | Known historical exposure. Repository remains public for grading | No history or visibility changes made. See §6. | Exposure confirmed by header-only check. E8. |
| T6-D02 — GitHub card visible text missing from accessible name | Medium, accessibility | Run axe with the Contact card in any of the three locales and inspect the link name. | The visible heading and explanatory text belong to the link’s accessible name. | The heading-only ARIA override excluded the visible explanatory text. Axe reported `label-content-name-mismatch` in all three locales. | Fixed locally | `index.html`, Contact GitHub card. Removed the overriding name and description so the anchor derives its name from both visible text nodes. | Zero violations in all three final axe page scans. E5. |
| T6-D03 — Kazakh email button label mismatch | Medium, accessibility | Select Kazakh and run axe on the Contact email link. | Accessible name includes the visible Kazakh action text. | The original accessible label used different phrasing. Axe reported `label-content-name-mismatch`. | Fixed locally | `assets/js/translations.js`, `contact.email.label` for `kk`. The accessible label now starts with the visible wording and preserves the approved address. | Zero violations in the final Kazakh axe scan. E5. |

The Chess.com HTTP 403 remains in the original automated log. The owner confirmed the link opens in a browser, which resolves the manual reachability check.

## 6. Security, dependability and recovery

- **Inputs and secrets.** The portfolio has no form, backend or account authentication. The language control uses three supported values and ignores an invalid stored value. The tested runtime includes the owner-approved email. The pattern scan found no credential candidates, student identifiers, private-document links or telephone links in that runtime. A pattern scan cannot prove the absence of every possible secret.
- **Current deployed runtime.** Based on the local ten-file allowlist used for upload, the deployed runtime contains `index.html`, three CSS/JS files and six selected site images. The allowlist excludes the two originals, internal documentation, private materials and raw assessment evidence. Tests against the allowlisted local server returned 404 for a private-reference path, an internal document, certificate imagery and both unselected originals. `private-reference/` has no path entries in local Git refs. [T8 runtime allowlist](08-deployment-and-reflection.md#runtime-allowlist)
- **Public repository and historical exposure.** The owner reported that the instructor requires the GitHub repository to be public. GitHub metadata verified public visibility. The T6 finding concerns older image copies, which a public repository can still expose. The current branch and deployment package exclude those copies. The historic test outcome remains recorded.
- **Recovery.** The source was restored with `git archive` into a unique temporary directory. A separate ignored selected-site image ZIP was extracted and all six SHA-256 hashes matched. A local accessibility patch was applied to the restored source and compared with the working files. The recovered candidate rendered eight sections, switched to Kazakh, showed both projects and decoded all six images in a fresh browser. The working project was not overwritten. The image ZIP is a separate local backup on the same machine. An off-device copy has not been verified.

## 7. Independent usability session

Use a participant other than the developer. Use a local test URL or another owner-approved preview. Explain that the website is being tested and ask the participant to think aloud. Read the prompts one at a time without pointing to controls. Record task outcome and any prompt given. Keep the participant identifier anonymous.

| Task | Neutral prompt | Observe |
|---|---|---|
| U1 | Find where the portfolio owner studies. | Can the participant reach Education and identify the institution? |
| U2 | Change the site to Kazakh or Russian. | Do they recognize the language control and current selection? |
| U3 | Find FineBank and open its repository. | Can they find Selected Projects and recognize the external link? |
| U4 | Find what the portfolio owner personally did on the churn project. | Do they distinguish the EDA Lead contribution from the team’s results? |
| U5 | Open a photograph and return to the page. | Can they find a close control or use Escape and continue? |
| U6 | Find how to email the portfolio owner. | Can they locate the address and choose between opening mail and copying? |

**Reported result.** A friend of the owner took part in a usability check. The owner reported an overall pass. The report does not identify the participant and has no task-by-task observations, device details or feedback from that session.

## 8. Known limitations

- The participant pass is owner-reported. Screen-reader speech was outside the testing scope.
- Chess.com opened in the owner browser check. YouTube was checked for HTTP reachability only.
- Clipboard tests used a secure loopback origin. They do not establish the behavior of every browser or operating-system clipboard policy.
- The mobile Lighthouse score of 97 is local. The launch record has no hosted Lighthouse score, separately exported TLS certificate report or full hosted per-asset network trace.
- Original photo accessibility in repository history is unresolved. Photo rights review and any off-device backup verification remain open.

## 9. T8 post-deployment checklist

| Check | Launch record |
|---|---|
| Upload the ten-file runtime allowlist directly into `htdocs` | Completed. The local upload set excludes Git metadata, private references, internal docs, the two originals, raw QA evidence and credentials. |
| Open the public HTTPS homepage and check for visible hosting errors | Completed. The owner confirmed that the portfolio is fully visible without an observed hosting error. [Live homepage](https://ryskul-daulet.freedev.app/) |
| Export certificate details and capture redirects, mixed-content checks and per-asset network status | Not captured. |
| Rerun the interaction, keyboard, language and browser matrix against the hosted site | No hosted regression run recorded. The detailed evidence covers the local release. |
| Measure hosted mobile Lighthouse performance | Not captured. The documented score of 97 is local. |
| Review the participant outcome | Overall pass reported by the owner. No task-level results or issues were supplied for retest. |
