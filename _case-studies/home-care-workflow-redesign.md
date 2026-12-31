---
title: Home Care Workflow Redesign
description: 'From January to May 2026, I updated how AddnAide''s home care aides log their visits and how those hours are reviewed. I also designed the admin areas that made the app a full platform. Most of the mockups I built were working Phoenix LiveView pages inside the product.'
problem: 'Aides use their phones to log visits while working in the field. In AddnAide, editing a time entry would restart approval for both the aide and employer, but the app didn''t show this. Budgets didn''t work in five-week months, and location checks failed if work happened away from the client''s address, with no fallback for Medicaid. In February, the project scope expanded, and the team had eight weeks to turn the app into a multi-tenant platform, driven by Medicaid compliance.'
role: 'I joined Launch Scout''s team on AddnAide through my practice, Ryan Arthur Digital. I built the discovery boards, wireframed for both desktop and mobile, and designed directly in the codebase using AddnAide''s design system. Between January 16 and May 1, I made 649 commits, writing 56% of the app''s HEEx template lines, 32% of its SCSS, and dozens of Phoenix LiveView mockups. The developers built the multi-tenant data separation and the content moderation backend. They also built the notification settings from my design and the production role switcher from my mockup.'
outcome: 'By May 1, the redesigned visit timer, review flows, dark theme, and five admin areas were live in production. The style guide was also in the repo for future developers. When help-desk and product-owner feedback came in about the visit timer, I addressed it in August during the private-pay pilot. Now, a paused timer tells aides their hours still need to be saved.<br /> <a href="/case-studies/addnaide-private-pay-pilot.html" class="button u-mt-100">Read the Pilot Case Study</a>'
results:
  - figure: 649 commits
    label: in 15 weeks
  - figure: '56%'
    label: 'of the app''s HEEx template lines'
  - figure: 5 admin areas
    label: live in production
  - figure: 17 sections
    label: in the design style guide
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
      - name: Hotjar
  - name: Web Development
    timeline: 7 weeks
    tags:
      - name: Phoenix LiveView
      - name: HEEx
      - name: SCSS
      - name: Dark Theme
testimonial: 'AddnAide, from the Council on Aging of Southwest Ohio, helps older adults and their families find and hire in-home caregivers, including caregivers paid through the Council''s programs for older adults.'
cite: Council on Aging of Southwest Ohio
client_note: 15 weeks building inside their app
icon: "\U0001F4CB"
tags:
  - name: Healthcare
size: large
aspect: wide
grid_order: 2
visible: true
solutions:
  - phase: Map and wireframe the visit
    title: service blueprint
    description: 'AddnAide had already gathered feedback from customers and staff, creating a list of pain points for each role. I organized these on a FigJam board and built three swimlane service blueprints. This blueprint tracks an appointment from scheduling to submitting a time entry, showing what the aide and employer do in the top lanes, problems in red, and possible solutions in yellow. Two main issues stood out: the approval loop and location tracking.'
    media: /assets/images/case-studies/home-care-workflow-redesign-service-blueprint.png
    media_alt: 'A swimlane service blueprint tracing an appointment from scheduling to submitting a time entry, with aide and employer actions on top, red issue cards for time entry approval and location tracking, and yellow opportunity cards below.'
  - phase: Map and wireframe the visit
    title: visit calendar wireframes
    description: 'The original appointments page showed a month calendar under budget cards that didn''t make sense, and the math failed in five-week months. My first wireframes changed this to a week view with a budget report below, broken down by aide. I noted that we''d need every aide linked to a client to track remaining hours. The per-aide report was just a proposal. At our first retrospective, the developers said these wireframes helped the team understand the project, and one commented, "Having a designer is always super helpful."'
    media: /assets/images/case-studies/home-care-workflow-redesign-visit-calendar-wireframes.png
    media_alt: 'A grayscale wireframe of the visits page in a week view, with visits in day columns and a Weekly Budget Reports section below that breaks each client''s hours down by aide into used, pending and remaining.'
  - phase: Map and wireframe the visit
    title: visit timer wireframes
    description: 'The aide''s dashboard shows the visit timer first, along with the verification method, a clock-out reminder, and pending visits that can be approved, edited, or denied with one tap. I designed this for both desktop and mobile since aides work in the field. From January 23 to February 4, I built these cards in code, matching the wireframes one for one.'
    media: /assets/images/case-studies/home-care-workflow-redesign-visit-timer-wireframes.png
    media_alt: 'Desktop and mobile wireframes of the aide''s dashboard: a Visit Timer card with client, clock-out reminder and verification method, a Visits card with a pending visit to approve, edit or deny, and a mobile list of upcoming visits by day.'
  - phase: Map and wireframe the visit
    title: time entry review
    description: 'For reviewers, a time entry without location data shows an "Unverified time entry" note above the Approve, Edit, and Deny options, and an activity feed lists every edit. The wireframes also included bigger ideas from the blueprint, like approval that resets only on major changes, a simple reject option, highlighting changes, and fallbacks for failed location checks. These ideas remained proposals and were not included in this project.'
    media: /assets/images/case-studies/home-care-workflow-redesign-time-entry-review.png
    media_alt: 'A wireframe of one time entry under review: 0.5 hours with its clock-in and clock-out times, an Unverified time entry note above Approve, Edit and Deny buttons, the visit details, and an activity feed listing each edit.'
  - phase: Test and ship the platform
    title: usability-test prototype
    description: 'By mid-March, the redesign was live, so I built a task-based usability-test prototype using screens from the app. I set up a Hotjar-hosted Figma test for aides and employers. Instruction cards guided participants through two tasks: approving a visit and scheduling one. The screens now showed the budget bar and location check on the visit timer.'
    media: /assets/images/case-studies/home-care-workflow-redesign-usability-test-prototype.png
    media_alt: 'The aide''s dashboard used in the usability test, with the visit timer showing a monthly budget bar and location access enabled, a time entry waiting for review, and an instruction card for task 1 of 2, approving a visit.'
  - phase: Test and ship the platform
    title: mockup to production
    description: 'The multi-tenant platform needed admin areas for funders, services, fiscal management providers, agreements, and system alerts. I created wireframes in two rounds, then built each as a developer-only LiveView mockup route. This let the team click through real pages before any data was available. On March 18 and 19, I committed mockups for five areas, and each became a production page between April 3 and May 1, two to six weeks later.'
    media: /assets/images/case-studies/home-care-workflow-redesign-mockup-to-production.png
    media_alt: 'A timeline of five admin areas, services, agreements, funders, fiscal management and app alerts, each going from a committed mockup route to a production LiveView in 15 to 43 days.'
  - phase: Test and ship the platform
    title: feedback after release
    description: 'After the redesign went live, users and customer-service staff told us some aides were pausing the timer and forgetting, or not realizing, that they still had to submit their hours to get paid for them. An open visit also blocked them from starting the next one. I wireframed a fix that explains what pausing does, then built it in August. A paused timer now says the hours are recorded but the visit still isn''t saved, and the aide gets a reminder. After the product owner''s review, I changed the button to "Save Visit."'
    media: /assets/images/case-studies/home-care-workflow-redesign-timer-fix-wireframe.png
    media_alt: 'A wireframe of a visit in progress: an orange prompt says a visit from Tuesday is still open and has to be ended before starting a new one, and a note under the Pause button explains that pausing does not save the time entry.'
  - phase: Set up the design system
    title: dark theme
    description: 'AddnAide didn''t have a dark mode, so I built one in February 2026. It''s contained in a single SCSS file that follows the device''s color scheme and leaves all existing component files unchanged. The tokens are tuned for contrast on dark backgrounds.'
    media: /assets/images/case-studies/home-care-workflow-redesign-dark-theme.png
    media_alt: 'The established light palette beside the dark theme''s tokens, each listed with its hex value and, for text and alert colors, its contrast ratio on the surface.'
  - phase: Set up the design system
    title: style guide
    description: 'I wrote a 17-section design style guide for developers and AI agents working in the codebase. The guide covers tokens, components, accessibility, and dark mode, with do and don''t examples throughout. It includes an architecture decision record explaining why the app uses custom SCSS instead of Tailwind.'
    media: /assets/images/case-studies/home-care-workflow-redesign-style-guide.png
    media_alt: 'The style guide''s 17-section table of contents beside sample pages: do and don''t examples for buttons, a color rule against pure black, and the decision record for custom SCSS over Tailwind.'
---

