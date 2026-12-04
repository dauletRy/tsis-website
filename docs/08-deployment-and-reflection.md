# T8 — Deployment and reflection

**Project:** KBTU Software Engineering TSIS #01, Vibe-Coded Personal Website

**Hosting:** InfinityFree free subdomain

**Deployment date:** 4 December 2026 (owner-reported)

**Public URL:** [ryskul-daulet.freedev.app](https://ryskul-daulet.freedev.app/)

**Initial deployed source commit:** `17e4ef3d8e1eb0aea77ec48f24a421bc507d4003`

The runtime source matches the earlier runtime commit `d488f73f81ef3446d2a47c2f37e5537b18bc8da2`. The six approved images came from the local release package. The Git commit that adds this report is a later documentation revision. The source reference above identifies the version used for the upload.

## Deployment and troubleshooting

The initial FTP attempt returned `530`, an authentication error. During the upload, placing the release inside a nested folder under `htdocs` left the public homepage returning `403`. Placing `index.html`, `assets/` and `images/` directly in the domain's `htdocs`, with relative paths and filename case preserved, resolved the visible `403`.

The owner confirmed that the public homepage opens over HTTPS and that the portfolio is fully visible without an observed hosting error. T6 records this as TC-26, an owner-confirmed live homepage smoke test. [T6 results](06-testing-and-quality-assurance.md)

## Runtime allowlist

The local release used for the initial upload contained exactly ten files.

```text
index.html
assets/css/styles.css
assets/js/main.js
assets/js/translations.js
images/main-photo-public.png
images/rubiks-cube-public.png
images/gym.png
images/gym2.png
images/book1.jpg
images/book2.jpg
```

The allowlist excludes Git metadata, internal documentation, private references, the two original photographs, credentials, raw QA evidence and private submission files. The two originals remain reachable through older public Git commits, as documented in T6. The instructor requires the repository to remain public. [T6 privacy finding](06-testing-and-quality-assurance.md#6-security-dependability-and-recovery)

## Favicon follow-up

The updated release adds `assets/favicon.png`, a 64 × 64 PNG prepared from the owner-supplied monogram. The updated `index.html` references it directly. The complete InfinityFree upload folder contains the eleven allowlisted runtime files. An incremental upload needs only the updated `index.html` and `assets/favicon.png` placed at those paths under `htdocs`.

Chrome loaded the updated homepage in a local smoke test. The local favicon URL returned HTTP 200 with the `image/png` content type. Live favicon delivery has yet to be verified.

## Verification and limits

| Check | Recorded result |
|---|---|
| Local release browser retest | Chrome, Edge and Firefox passed 81 browser, language and viewport combinations. |
| Local accessibility | Axe-core reported zero confirmed violations in four sampled states. Manual review findings are recorded in T6. |
| Local mobile performance | Lighthouse 13.7.0 scored 97, with 0.9 s LCP and 0 CLS, on a loopback URL. |
| Live HTTPS homepage | Pass for the owner-confirmed smoke test. The owner saw the portfolio without an observed hosting error. |
| Hosted performance and network evidence | Hosted Lighthouse, a full per-asset status trace and a separately exported TLS certificate report were not captured. |
| Friend usability check | Overall pass reported by the owner. Task-level outcomes, device details and feedback were not retained in the report. |

[T6 testing and QA](06-testing-and-quality-assurance.md) · [T7 AI collaboration and evaluation](07-ai-collaboration-and-evaluation.md)

## Student reflection

I wanted the portfolio to let readers find my education, projects and contact information quickly in English, Kazakh or Russian. Defining the eight sections before implementing the site gave me a stable structure while the presentation changed. The language selector made me think about what happens to someone who switches languages halfway through a page. The first implementation could preserve the section link while moving the project the visitor was reading out of view. Measuring the position of the visible project heading gave me a clearer acceptance criterion and a way to check the fix.

AI helped me draft requirements, build the initial page and run repetitive checks. I still had to decide which suggestions fit the assignment and the content I could publish. For example, the first design omitted the separate language activity diagram. I asked to keep the component diagram and add the activity diagram because each serves a different purpose. I also changed the portrait placement after seeing it in context. Recording those decisions made it easier to explain how the design evolved and which changes I approved.

The accessibility tests showed me that a control can look right and respond to the keyboard while presenting a different name to assistive technology. The axe findings on the GitHub card and Kazakh email link gave me concrete problems to correct and retest. The browser matrix helped check layout and language combinations systematically, including widths close to the menu breakpoint. A friend also completed a usability check, and I reported an overall pass. In a future session, I would record each task outcome and any point of hesitation so the result could guide specific improvements.

Deployment made the document root a practical concern. The FTP attempt first returned an authentication error, and the nested release folder led to a visible 403. Placing the homepage and its asset folders directly inside the correct `htdocs` directory resolved the visible error. Opening the public HTTPS URL let me confirm that the portfolio was visible. The mobile Lighthouse score of 97 describes the local release. For a future launch, I would capture performance and network evidence against the public URL at the time I check the page.

The two photographs still reachable through older public Git commits taught me to check repository history separately from the files I upload. The ten-file allowlist limits the current website to its homepage, styles, scripts and approved images. The instructor requires the repository to remain public, so I have kept the history finding visible in the QA report. I would use the same allowlist approach for future releases and inspect the first public commit before publishing any personal assets.
