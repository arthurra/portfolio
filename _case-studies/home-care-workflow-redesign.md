---
title: Home Care Workflow Redesign
description: 'From January to May 2026, I updated how AddnAide''s home care aides log their visits and how those hours are reviewed. I also designed the admin areas that made the app a full platform. Most of the mockups I built were working Phoenix LiveView pages inside the product.'
problem: 'Aides use their phones to log visits while working in the field. In AddnAide, editing a time entry would restart approval for both the aide and employer, but the app didn’t show this. Budgets didn’t work in five-week months, and location checks failed if work happened away from the client’s address, with no fallback for Medicaid. In February, the project scope expanded, and the team had eight weeks to turn the app into a multi-tenant platform, driven by Medicaid compliance.'
role: 'I joined Launch Scout''s team on AddnAide through my practice, Ryan Arthur Digital. I built the discovery boards, wireframed for both desktop and mobile, and designed directly in the codebase using AddnAide''s design system. Between January 16 and May 1, I made 649 commits, writing 56% of the app’s HEEx template lines, 32% of its SCSS, and dozens of Phoenix LiveView mockups. The developers used my designs to build multi-tenant data separation, notification settings, the content moderation backend, and the production role switcher.'
outcome: 'By May 1, the redesigned visit timer, review flows, dark theme, and five admin areas were live in production. The style guide was also in the repo for future developers. When help-desk and product-owner feedback came in about the visit timer, I addressed it in August during the private-pay pilot. Now, a paused timer tells aides their hours still need to be saved.<br /> <a href="/case-studies/addnaide-private-pay-pilot.html" class="button u-mt-100">Read the Pilot Case Study</a>'
cover_image: /assets/images/case-studies/thumbnails/home-care-workflow-redesign-thumbnail.png
color: blue
category: product design
services:
  - name: UI Design
    timeline: 4 weeks
    tags:
      - name: Service Blueprints
      - name: Wireframes
      - name: Figma
  - name: Prototyping
    timeline: 4 weeks
    tags:
      - name: LiveView Mockups
      - name: Usability-Test Prototype
  - name: Web Development
    timeline: 7 weeks
    tags:
      - name: Phoenix LiveView
      - name: HEEx
      - name: SCSS
      - name: Dark Theme
testimonial: 'AddnAide, from the Council on Aging of Southwest Ohio, helps older adults and their families find and hire in-home caregivers, including caregivers paid through the Council''s programs for older adults.'
cite: Council on Aging of Southwest Ohio
icon: "\U0001F4CB"
tags:
  - name: Healthcare
size: large
aspect: wide
grid_order: 9
visible: true
solutions:
  - title: service blueprint
    description: 'AddnAide had already gathered feedback from customers and staff, creating a list of pain points for each role. I organized these on a FigJam board and built three swimlane service blueprints. This blueprint tracks an appointment from scheduling to submitting a time entry, showing what the aide and employer do in the top lanes, problems in red, and possible solutions in yellow. Two main issues stood out: the approval loop and location tracking.'
    media: /assets/images/case-studies/home-care-workflow-redesign-service-blueprint.png
  - title: visit calendar wireframes
    description: 'The original appointments page showed a month calendar under budget cards that didn’t make sense, and the math failed in five-week months. My first wireframes changed this to a week view with a budget report below, broken down by aide. I noted that we’d need every aide linked to a client to track remaining hours. The per-aide report was just a proposal. At our first retrospective, the developers said these wireframes helped the team understand the project, and one commented, "Having a designer is always super helpful."'
    media: /assets/images/case-studies/home-care-workflow-redesign-visit-calendar-wireframes.png
  - title: visit timer wireframes
    description: 'The aide’s dashboard shows the visit timer first, along with the verification method, a clock-out reminder, and pending visits that can be approved, edited, or denied with one tap. I designed this for both desktop and mobile since aides work in the field. From January 23 to February 4, I built these cards one by one.'
    media: /assets/images/case-studies/home-care-workflow-redesign-visit-timer-wireframes.png
  - title: time entry review
    description: 'For reviewers, a time entry without location data shows an "Unverified time entry" note above the Approve, Edit, and Deny options, and an activity feed lists every edit. The wireframes also included bigger ideas from the blueprint, like approval that resets only on major changes, a simple reject option, highlighting changes, and fallbacks for failed location checks. These ideas remained proposals and were not included in this project.'
    media: /assets/images/case-studies/home-care-workflow-redesign-time-entry-review.png
  - title: usability-test prototype
    description: 'By mid-March the redesign was running, so I built a task-based usability-test prototype from screens of the app as built, set up as a Hotjar-hosted Figma test for aides and employers. Instruction cards walk a participant through two tasks, approving a visit and scheduling one, and the screens show the budget bar and location check now living on the visit timer.'
    media: /assets/images/case-studies/home-care-workflow-redesign-usability-test-prototype.png
  - title: mockup to production
    description: 'The multi-tenant platform needed admin areas for funders, services, fiscal management providers, agreements, and system alerts. I wireframed them in two rounds, then built each one as a dev-only LiveView mockup route, so the team could click through real pages before any data existed. On March 18 and 19 I committed mockups for five areas, and each became a production page between April 3 and May 1, two to six weeks later.'
    media: /assets/images/case-studies/home-care-workflow-redesign-mockup-to-production.png
  - title: dark theme
    description: 'AddnAide had no dark mode, so I built one in February 2026. It lives in a single SCSS file that follows the device''s color scheme and leaves every existing component file untouched, with tokens tuned for contrast on dark surfaces. I wrote 1,468 of its 1,469 lines.'
    media: /assets/images/case-studies/home-care-workflow-redesign-dark-theme.png
  - title: style guide
    description: 'I wrote a 17-section design style guide for the developers and AI agents working in the codebase, and it also renders inside the app at /design-guide. It covers tokens, components, accessibility, and dark mode, with do and don''t examples throughout and one architecture decision record explaining why the app stays on custom SCSS rather than Tailwind.'
    media: /assets/images/case-studies/home-care-workflow-redesign-style-guide.png
---

