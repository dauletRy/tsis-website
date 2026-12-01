# Desktop wireframe

Internal design for a 1440 CSS px viewport. The centered editorial grid is about 1200 px wide with 12 columns and 24 px gutters. Allow roughly 72 px between sections and keep prose near 65 characters per line. English labels and content cues are provisional.

```text
1440 px viewport / centered 1200 px content
  Skip to main content [visible on focus]
 ┌──────────────────────────────────────────────────────────────────────┐
 │ Ryskul Daulet                                      [ EN | KZ | RU ]  │
 │ Home · About · Education · Technical Background · Experience         │
 │                     · Interests · Future Goals · Contact             │
 └──────────────────────────────────────────────────────────────────────┘

 ┌─ HOME #home ──────────────────────────┬──────────────────────────────┐
 │ Ryskul Daulet                         │                              │
 │ Aspiring Machine Learning Engineer    │   [Owner portrait          ] │
 │ Third-year Information Systems        │   [Approx. 4:5 crop        ] │
 │ student at KBTU.                      │                              │
 │ [View experience]  [Contact me]       │                              │
 └───────────────────────────────────────┴──────────────────────────────┘
             7 columns                               5 columns

 ┌─ 4-column heading rail ─────┬─ 8-column content ─────────────────────┐
 │ ABOUT                       │ Short profile and spoken languages     │
 │                             │                                        │
 │ EDUCATION                   │ KBTU / Information Systems             │
 │                             │ Taraz Bilim-Innovation Lyceum          │
 │                             │ 2019–2024 / Altyn Belgi                │
 │                             │                                        │
 │ TECHNICAL BACKGROUND        │ [Completed courses] [QA skills/tools]  │
 │                             │ [Verified project links if available]  │
 │                             │                                        │
 │ EXPERIENCE                  │ QA Engineer Intern / a1qa              │
 │                             │ June–July 2026 / online                │
 │                             │ [Owner-approved factual summary]       │
 │                             │                                        │
 │ INTERESTS                   │ [Rubik’s cube photo]*  [Gym photo]*    │
 │                             │ [Chess / Reading / Volleyball]         │
 │                             │ [Telegram blog] [Dance video ↗]        │
 │                             │                                        │
 │ FUTURE GOALS                │ Machine learning career direction      │
 │                             │                                        │
 │ CONTACT                     │ [GitHub ↗]  [Telegram ↗]               │
 └─────────────────────────────┴────────────────────────────────────────┘

 ┌─ FOOTER ─────────────────────────────────────────────────────────────┐
 │ Ryskul Daulet    [Back to Home]               [GitHub ↗] [Telegram ↗]│
 └──────────────────────────────────────────────────────────────────────┘
 * Placeholders for owner-supplied photos pending clearance.
```

The brand and footer return link go to Home. The global navigation stays visible within the desktop header and links to all eight anchors. It may wrap across lines to accommodate translations. Visitors can also read in document order or jump directly from the hero to Experience or Contact. Anchor targets expose their headings when focused. External arrows mark links that leave the portfolio. GitHub, Telegram and YouTube appear after approval and destination checks.
