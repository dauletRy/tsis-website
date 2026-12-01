# Mobile wireframe

Internal design for a 375 CSS px viewport. Use 16 px side gutters, a single reading column and about 40–48 px between sections. Labels and cards wrap with their content.

```text
375 px viewport / 343 px content
┌─────────────────────────────────────┐
│ Ryskul Daulet               [Menu]  │
│ Language        [EN] [KZ] [RU]      │
└─────────────────────────────────────┘
 When Menu is expanded, inline:
┌─────────────────────────────────────┐
│ Home                                │
│ About                               │
│ Education                           │
│ Technical Background                │
│ Experience                          │
│ Interests                           │
│ Future Goals                        │
│ Contact                             │
└─────────────────────────────────────┘

┌─ HOME #home ────────────────────────┐
│ Ryskul Daulet                       │
│ Aspiring Machine Learning Engineer  │
│ Third-year Information Systems      │
│ student at KBTU.                    │
│ [          View experience        ] │
│ [            Contact me           ] │
│        [Owner portrait, 4:5]        │
└─────────────────────────────────────┘

 ABOUT
   Short profile and spoken languages

 EDUCATION
   [KBTU / Information Systems]
   [Taraz Bilim-Innovation Lyceum
    2019–2024 / Altyn Belgi]

 TECHNICAL BACKGROUND
   [Completed courses]
   [QA knowledge and tools]
   [Verified links if available]

 EXPERIENCE
   [QA Engineer Intern / a1qa]
   [June–July 2026 / online]
   [Owner-approved factual summary]

 INTERESTS
   [Rubik’s cube / approved photo*]
   [Fitness / approved photo*]
   [Chess / Reading / Volleyball]
   [Telegram blog ↗]
   [School dance video ↗]

 FUTURE GOALS
   Machine learning career direction

 CONTACT
   [GitHub ↗]
   [Telegram ↗]

┌─ FOOTER ────────────────────────────┐
│ Ryskul Daulet                       │
│ [Back to Home]                      │
│ [GitHub ↗]   [Telegram ↗]           │
└─────────────────────────────────────┘
 * Photo positions pending clearance.
```

The identity, introduction and stacked CTA buttons come before the portrait to keep the first screen useful. Section headings move above their content, and the experience and interest cards take the full content width. The compact header keeps language controls visible with the menu closed. The menu expands in the page flow, with a visible focus state and a proposed 44 CSS px minimum target height. Selecting a section closes the menu and moves focus to the destination. Escape closes an open menu and returns focus to its button. A skip link appears on keyboard focus.
