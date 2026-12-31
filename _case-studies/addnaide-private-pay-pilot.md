---
title: Private Pay Discovery Sprint
description: 'For three weeks, I led discovery for AddnAide''s private-pay pilot. I used Claude agents I built to handle overnight drafting, then turned the pilot into a working demo. The product owner left with a signed scope, an estimate based on the code, and 17 screens that matched the story cards used for the estimate.'
problem: 'AddnAide was originally designed for publicly funded care, where a care manager sets up the plan and a public program pays the caregiver. The pilot introduced families who pay privately. These families sign themselves up, set up care, agree on a rate with a caregiver, and get billed, all without a care manager. The product owner needed a scope and estimate she could stand behind, delivered in weeks instead of months. Usually, discovery is the first thing cut for time. A mockup gets approved, a ticket is written from memory a week later, and an estimate is made from the ticket. By the time someone builds it, the three often don''t match.'
role: 'I led discovery for the pilot, running daily sessions with AddnAide''s product owner. I logged every decision before it became a story card, rebuilt the story map around real users, and priced each card by reviewing the codebase. I also wrote Claude agents to handle overnight tasks like checking the board, drafting cards, updating wireframes, and preparing for the next day. People made every decision and sent every message to the client. Then, I built the demo screens in Phoenix LiveView and SCSS with the lead developer, who used them to build the pilot.'
outcome: 'The product owner left with a signed statement of work and a scope narrowed to 48 required cards out of 53 for the Pilot release. We made these cuts together on the story map, card by card, using a rule set before the session. Deferred stories moved to Fast Follow and Unscheduled releases. The estimate landed at 237.5 hours, just under the 240-hour budget. We built 17 working screens in five days and demoed them three weeks after kickoff. Real users then logged in to try the flows, and we used PostHog to record those remote, async tests. The clickable demo became the specification for the lead developer, and the private-pay work has been in production since late September.'
results:
  - figure: 3 weeks
    label: from kickoff to demo
  - figure: 48 of 53
    label: story cards kept for the pilot
  - figure: 237.5 hours
    label: estimated, against a 240-hour budget
  - figure: 17 screens
    label: built in five days
cover_image: /assets/images/case-studies/thumbnails/addnaide-private-pay-pilot-thumbnail.png
color: blue
category: product design
services:
  - name: UI Design
    timeline: 2.5 weeks
    tags:
      - name: Story Mapping
      - name: Stakeholder Interviews
      - name: Decision Log
  - name: Prototyping
    timeline: 2.5 weeks
    tags:
      - name: Claude Agents
      - name: Generated HTML Wireframes
      - name: Code-Based Estimates
      - name: PostHog User Testing
  - name: Web Development
    timeline: 5 days
    tags:
      - name: Phoenix LiveView
      - name: Elixir
      - name: SCSS
testimonial: 'AddnAide, from the Council on Aging of Southwest Ohio, helps older adults and their families find and hire in-home caregivers, including caregivers paid through the Council''s programs for older adults.'
cite: Council on Aging of Southwest Ohio
client_note: I led their 3-week discovery
icon: "\U0001F3E1"
tags:
  - name: Healthcare
size: featured
grid_order: 4
visible: true
solutions:
  - phase: Scope the pilot
    title: story map and scope cut
    description: 'The product owner''s first map sorted about 40 cards by system area, so I reorganized it into nine activities in the order people use them, from a family signing up to staff monitoring the program. Before the scope session, I set one rule: a card stays in the pilot only if the journey fails without it or if it addresses a safety, compliance, or privacy risk. We applied this rule to each card, and those that didn''t meet it moved to Fast Follow and Unscheduled releases instead of being deleted, making the cut easier to accept.'
    media: /assets/images/case-studies/addnaide-private-pay-pilot-story-map.png
    media_alt: 'The pilot''s story map: columns of story cards under the activities a family, caregiver and staff move through, from signing up to hiring a caregiver and settling the rate.'
  - phase: Scope the pilot
    title: decision log
    description: 'Each session ended with a decision, and every decision was logged with the date, who made it, and why, before it became a story card. The log kept us accountable when things changed. The process for how a family sets up care changed eleven times, moving from a wizard to the checklist we built, and each change included its reason.'
    media: /assets/images/case-studies/addnaide-private-pay-pilot-decision-log.png
    media_alt: 'The decision log. Decision 17 states the one-rule scope boundary with its rationale and consequences; below it, decision 10 traces how a family sets up care through eleven dated entries, from wizard to checklist.'
  - phase: Discovery, day and night
    title: agent workflow
    description: 'We held sessions during the day. At night, Claude agents I built read the meeting summaries, checked them against the board, drafted story cards from new decisions, updated the wireframes, and wrote guides for the next morning. Each agent had a specific job and a list of things it couldn''t change. Nothing was sent to the client unless a person reviewed and sent it.'
    media: /assets/images/case-studies/addnaide-private-pay-pilot-agent-workflow.png
    media_alt: 'A diagram of a discovery day: people run the sessions, make the calls and send everything to the client by day; overnight, Claude agents synthesize the day, draft cards, regenerate wireframes and prep the next session, all around one shared story map.'
  - phase: Discovery, day and night
    title: generated wireframes
    description: 'I described each screen in the pilot by what a person sees and does there, and Claude generated the HTML wireframes from these outlines. When a decision changed, I updated the outline and ran it again, so the set went through nine revisions in eight days. The card numbers under each screen link back to the story map and the estimate.'
    media: /assets/images/case-studies/addnaide-private-pay-pilot-wireframe-index.png
    media_alt: 'The index of the pilot''s HTML wireframes, starting with the family sign-up flow, where each screen is tagged new, adapted or existing and lists the story cards it covers.'
  - phase: Discovery, day and night
    title: the late change
    description: 'A week before discovery ended, we found out that families in a publicly funded care program could also pay for extra care themselves. The product owner decided they should add private pay to their existing account instead of creating a new one. Overnight, this led to seven new story cards and four wireframes, including one where a family adds private pay without entering information twice.'
    media: /assets/images/case-studies/addnaide-private-pay-pilot-add-private-pay-wireframe.png
    media_alt: 'The Add Private Pay wireframe: a family already in a public program adds private pay for the same person, reusing the profile on file, agreeing to private-pay terms, and seeing what happens next.'
  - phase: Discovery, day and night
    title: estimate from the code
    description: 'I estimated each card by reviewing the code it would affect, so the estimate was based on the codebase, not on memory. If another card already covered some of the work, the worksheet listed the file and line, and the hours were adjusted. The required cards totaled 237.5 hours, just under the 240-hour budget, and we checked the total by adding up every card on the board.'
    media: /assets/images/case-studies/addnaide-private-pay-pilot-estimate.png
    media_alt: 'A page of the estimation worksheet: each pilot card''s hours revised against the code it touches, with the file and function it was priced from, and totals of 48 required cards at a 237.5-hour midpoint.'
  - phase: Build the demo
    title: setup checklist
    description: 'Discovery began with the idea of an onboarding wizard, but after all the changes in the log, we ended up with a checklist on the family''s dashboard. Each item opens a short form and can be completed in any order. When everything is finished, the checklist disappears, and the dashboard returns to normal.'
    media: /assets/images/case-studies/addnaide-private-pay-pilot-setup-checklist.png
    media_alt: 'The family dashboard with a Finish Setting Up Care checklist, three of seven items done and the rest open in any order, above notifications and visits.'
  - phase: Build the demo
    title: job offer
    description: 'The program sets a minimum and maximum hourly rate, and each family and caregiver agrees on a rate within that range. A caregiver can accept the offer, suggest a different rate, or decline with an optional note. The caregiver''s response appears as a notification on the family''s dashboard.'
    media: /assets/images/case-studies/addnaide-private-pay-pilot-job-offer.png
    media_alt: 'A caregiver''s job offer screen showing the work, a rate of $30 an hour, an optional note to the family, and buttons to accept, suggest another rate or turn the offer down.'
  - phase: Build the demo
    title: visit timer
    description: 'The late change affects a caregiver''s day here. She chooses which program each visit counts toward, and the hours reduce that program''s monthly budget. This way, a family''s publicly funded care and their private-pay care never mix.'
    media: /assets/images/case-studies/addnaide-private-pay-pilot-visit-timer.png
    media_alt: 'A caregiver''s dashboard with the visit timer, a program picker and the program''s monthly budget of hours remaining, beside upcoming visits and clients.'
---

