---
title: Private Pay Discovery Sprint
description: 'For three weeks, I led discovery for AddnAide''s private-pay pilot. I used Claude agents I built to handle overnight drafting, then turned the pilot into a working demo. The product owner left with a signed scope, an estimate based on the code, and 17 screens that matched the story cards used for the estimate.'
problem: 'AddnAide was originally designed for publicly funded care, where a care manager sets up the plan and a public program pays the caregiver. The pilot introduced families who pay privately. These families sign themselves up, set up care, agree on a rate with a caregiver, and get billed, all without a care manager. The product owner needed a scope and estimate she could stand behind, delivered in weeks instead of months. Usually, discovery is the first thing cut for time. A mockup gets approved, a ticket is written from memory a week later, and an estimate is made from the ticket. By the time someone builds it, the three often don''t match.'
role: 'I led discovery for the pilot, running daily sessions with AddnAide''s product owner. I logged every decision before it became a story card, rebuilt the story map around real users, and priced each card by reviewing the codebase. I also wrote Claude agents to handle overnight tasks like checking the board, drafting cards, updating wireframes, and preparing for the next day. I kept a log of every decision and message to the client. Then, I built the demo screens in Phoenix LiveView and SCSS with the lead developer, who used them to build the pilot.'
outcome: 'The product owner left with a signed statement of work and a scope narrowed to 48 required cards out of 53 for the Pilot release. We made these cuts together on the story map, card by card, using a rule set before the session. Deferred stories moved to Fast Follow and Unscheduled releases. The estimate landed at 237.5 hours, just under the 240-hour budget. We built 17 working screens in five days and demoed them three weeks after kickoff. The clickable demo became the specification for the lead developer, and the private-pay work has been in production since late September.'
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
  - name: Web Development
    timeline: 5 days
    tags:
      - name: Phoenix LiveView
      - name: Elixir
      - name: SCSS
testimonial: 'AddnAide, from the Council on Aging of Southwest Ohio, helps older adults and their families find and hire in-home caregivers, including caregivers paid through the Council''s programs for older adults.'
cite: Council on Aging of Southwest Ohio
icon: "\U0001F3E1"
tags:
  - name: Healthcare
size: featured
grid_order: 4
visible: true
solutions:
  - title: story map and scope cut
    description: 'The product owner''s first map sorted about 40 cards by system area, so I reorganized it into nine activities in the order people use them, from a family signing up to staff monitoring the program. Before the scope session, I set one rule: a card stays in the pilot only if the journey fails without it or if it addresses a safety, compliance, or privacy risk. We applied this rule to each card, and those that didn''t meet it moved to Fast Follow and Unscheduled releases instead of being deleted, making the cut easier to accept.'
    media: /assets/images/case-studies/addnaide-private-pay-pilot-story-map.png
  - title: decision log
    description: 'Each session ended with a decision, and every decision was logged with the date, who made it, and why, before it became a story card. The log kept us accountable when things changed. The process for how a family sets up care changed eleven times, moving from a wizard to the checklist we built, and each change included its reason.'
    media: /assets/images/case-studies/addnaide-private-pay-pilot-decision-log.png
  - title: agent workflow
    description: 'We held sessions during the day. At night, Claude agents I built read the meeting summaries, checked them against the board, drafted story cards from new decisions, updated the wireframes, and wrote guides for the next morning. Each agent had a specific job and a list of things it couldn''t change. Nothing was sent to the client unless a person reviewed and sent it.'
    media: /assets/images/case-studies/addnaide-private-pay-pilot-agent-workflow.png
  - title: generated wireframes
    description: 'I outlined every screen in the pilot as what a person sees there and what they do, and Claude generated the HTML wireframes from those outlines. When a decision moved, I changed the outline and ran it again, which is how the set got through nine revisions in eight days. The card numbers under each screen tie it back to the story map and the estimate.'
    media: /assets/images/case-studies/addnaide-private-pay-pilot-wireframe-index.png
  - title: the late change
    description: 'With a week of discovery left, we learned that families already in a publicly funded care program can also pay for extra care themselves. The product owner decided they should add private pay to the account they already had instead of opening a second one. Overnight that became seven new story cards and four wireframes, including this one, where a family adds private pay without entering anything twice.'
    media: /assets/images/case-studies/addnaide-private-pay-pilot-add-private-pay-wireframe.png
  - title: estimate from the code
    description: 'I priced each card by reading the code it would touch, so the estimate rested on the codebase rather than on anyone''s memory of a ticket. When another card already covered part of the work, the worksheet names the file and line, and the number moved. The required cards came to a 237.5-hour midpoint against a 240-hour budget, and we checked the total by summing every card on the board.'
    media: /assets/images/case-studies/addnaide-private-pay-pilot-estimate.png
  - title: setup checklist
    description: 'Discovery started with an onboarding wizard in mind and ended, after all that back-and-forth in the log, on a checklist on the family''s dashboard. Each item opens its own short form and can be done in any order. Once everything is done, the checklist disappears and the dashboard is just the dashboard.'
    media: /assets/images/case-studies/addnaide-private-pay-pilot-setup-checklist.png
  - title: job offer
    description: 'The program sets a minimum and maximum hourly rate, and each family and caregiver agree on their own rate within it. A caregiver can accept the offer, suggest another rate, or turn it down, with an optional note, and her answer shows up as a notification on the family''s dashboard.'
    media: /assets/images/case-studies/addnaide-private-pay-pilot-job-offer.png
  - title: visit timer
    description: 'The late change shows up in a caregiver''s day here. She picks which program each visit counts against, and the hours draw down that program''s monthly budget, so a family''s publicly funded care and the care they pay for themselves never mix.'
    media: /assets/images/case-studies/addnaide-private-pay-pilot-visit-timer.png
---

