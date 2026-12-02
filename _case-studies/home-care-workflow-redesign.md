---
title: Home Care Workflow Redesign
description: >-
  Between January and May 2026 I redesigned how AddnAide's home care aides
  log their visits and how those hours get reviewed, then designed the admin
  areas that turned the app into a platform. I built nearly all of the mockups
  as working Phoenix LiveView pages inside the product.
problem: >-
  Aides log their visits on a phone, out in the field. In AddnAide, any edit to a time entry restarted approval for both
  the aide and the employer, and nothing on screen said so. Budgets broke in
  five-week months, and location checks failed whenever the work happened
  away from the client's address, with no fallback that would satisfy
  Medicaid. Then, in February, the scope grew: the team had 8 weeks to turn the
  app into a multi-tenant platform, with Medicaid
  documentation as the compliance driver.
role: >-
  I joined Launch Scout's team on AddnAide through my practice, Ryan Arthur
  Digital, built the discovery boards, wireframed on desktop and at 390 px, and
  then designed in the codebase inside AddnAide's existing design system. In my
  649 commits from January 16 to May 1, I wrote 56% of the app's HEEx template
  lines, 32% of its SCSS, and nearly all of its 44 Phoenix LiveView mockup
  routes. The developers built the multi-tenant data separation, notification
  settings from my design, the content moderation backend, and the production
  role switcher from my mockup.
outcome: >-
  By May 1 the redesigned visit timer and review flows, a dark theme, and five
  admin areas were in production, with the style guide in the repo for whoever
  builds next. When help-desk and product-owner feedback came back on the visit
  timer, I picked it up in August during the private-pay pilot, so a paused
  timer now tells aides their hours still need saving.<br /> <a href="/case-studies/addnaide-private-pay-pilot.html" class="button u-mt-100">Read the Pilot Case Study</a>
cover_image: /assets/images/case-studies/thumbnails/home-care-workflow-redesign-thumbnail.png
category: product design
services:
  - name: UI Design
    timeline: Jan to Mar 2026
    tags:
      - name: Service Blueprints
      - name: Story Mapping
      - name: Wireframes
      - name: Figma
  - name: Prototyping
    timeline: Jan to Apr 2026
    tags:
      - name: LiveView Mockups
      - name: Usability-Test Prototype
  - name: Web Development
    timeline: Jan to May 2026
    tags:
      - name: Phoenix LiveView
      - name: HEEx
      - name: SCSS
      - name: Dark Theme
testimonial: >-
  AddnAide, from the Council on Aging of Southwest Ohio, helps older adults
  and their families find and hire in-home caregivers, including caregivers
  paid through the Council's programs for older adults.
cite: "Council on Aging of Southwest Ohio"
icon: "\U0001F4CB"
color: yellow
tags:
  - name: Healthcare
visible: true
size: large
grid_order: 1
aspect: wide
solutions:
  - title: service blueprint
    description: >-
      AddnAide had already researched with its customers and internal staff
      and brought a profile of pain points by role. I organized them on a
      FigJam board, then built a story map and three swimlane service
      blueprints. This one follows an
      appointment from scheduling to a submitted time entry, with what the
      aide and the employer do in the top lanes, what goes wrong in red, and
      what we could do about it in yellow. Two clusters stood out right away,
      the approval loop and location tracking.
    media: /assets/images/case-studies/home-care-workflow-redesign-service-blueprint.png
  - title: time entry story map
    description: >-
      The story map laid every state a time entry passes through, from
      requested to pulled for payroll, next to the actions that move it,
      including the change-request loop between employer and aide. At our
      January 23 retro, a developer wrote, "Having a designer is always super
      helpful," and my ideas for the next round were
      to bring the whole team into discovery and break it into bite-sized
      concepts.
    media: /assets/images/case-studies/home-care-workflow-redesign-time-entry-story-map.png
  - title: visit timer wireframes
    description: >-
      The aide's dashboard puts the visit timer first, with the verification
      method, a clock-out reminder, and pending visits they can approve, edit,
      or deny in one tap. I drew it on desktop and at 390 px wide, because aides
      do this work in the field. My commits from January 23 to February 4 build
      these cards one for one.
    media: /assets/images/case-studies/home-care-workflow-redesign-visit-timer-wireframes.png
  - title: time entry review
    description: >-
      On the reviewer's side, a time entry without location data carries an
      "Unverified time entry" note above Approve, Edit, and Deny, and an
      activity feed lists every edit. These wireframes also held the bigger
      proposals from the blueprint: approval that only resets on material
      changes, a simple reject, highlighting what changed, and fallbacks when
      location fails. Those stayed proposals and didn't ship in this
      engagement.
    media: /assets/images/case-studies/home-care-workflow-redesign-time-entry-review.png
  - title: usability-test prototype
    description: >-
      By mid-March the redesign was running, so I built a task-based
      usability-test prototype from screens of the app as built, set up as a
      Hotjar-hosted Figma test for aides and employers. Instruction cards walk
      a participant through two tasks, approving a visit and scheduling one,
      and the screens show the budget bar and location check now living on
      the visit timer.
    media: /assets/images/case-studies/home-care-workflow-redesign-usability-test-prototype.png
  - title: platform admin wireframes
    description: >-
      The multi-tenant platform needed admin areas for funders, services,
      fiscal management providers, agreements, and system alerts. I
      wireframed them in two rounds, adding search and filters in the second.
      Edit Funder shows how much one record ties together: contract dates,
      providers, packages, services, and a region tree. The region tree stayed
      a proposal; the rest of the funder record shipped on April 8.
    media: /assets/images/case-studies/home-care-workflow-redesign-platform-admin-wireframes.png
  - title: mockup to production
    description: >-
      From the wireframes I built each admin area as a dev-only LiveView
      mockup route, so the team could click through real pages before any
      data existed. On March 18 and 19 I committed mockups for five areas,
      and each became a production page between April 3 and May 1, two to six
      weeks later.
    media: /assets/images/case-studies/home-care-workflow-redesign-mockup-to-production.png
  - title: dark theme
    description: >-
      AddnAide had no dark mode, so I built one in February 2026. It lives in
      a single SCSS file that follows the device's color scheme and leaves
      every existing component file untouched, with tokens tuned for
      contrast on dark surfaces. I wrote 1,468 of its 1,469 lines.
    media: /assets/images/case-studies/home-care-workflow-redesign-dark-theme.png
  - title: style guide
    description: >-
      I wrote a 17-section design style guide for the developers and AI agents
      working in the codebase, and it also renders inside the app at
      /design-guide. It covers tokens, components, accessibility, and dark
      mode, with do and don't examples throughout and one architecture
      decision record explaining why the app stays on custom SCSS rather than
      Tailwind.
    media: /assets/images/case-studies/home-care-workflow-redesign-style-guide.png
---
