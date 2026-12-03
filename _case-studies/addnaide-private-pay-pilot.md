---
title: Private Pay Discovery Sprint
description: 'Over three weeks, I ran discovery for AddnAide''s private-pay pilot with Claude agents I wrote doing the overnight drafting, and then built the pilot as a working demo. The product owner left with a signed scope, an estimate read from the code, and 17 screens that match the story cards the estimate was built from.'
problem: 'AddnAide was built for publicly funded care, where a care manager sets up the plan and a public program pays the caregiver. The pilot added families who pay privately. They would sign themselves up, set up care, agree on a rate with a caregiver, and get billed, with no care manager involved. The product owner needed a scope and an estimate she could defend, in weeks rather than months. On most projects discovery is the first thing cut for time. A mockup gets approved, a ticket gets written from memory a week later, and an estimate gets written from the ticket, and by the time anyone builds it the three no longer agree.'
role: 'I led discovery for the pilot. I ran daily working sessions with AddnAide''s product owner, kept a log of every decision before it became a story card, rebuilt the story map around the people using the product, and priced each card by reading the existing codebase. I wrote the Claude agents that worked overnight, checking each day against the board, drafting cards, regenerating wireframes, and preparing the next day''s sessions, while people kept every decision and every message to the client. Then I built the demo screens in Phoenix LiveView and SCSS alongside the lead developer, who built the pilot from them.'
outcome: 'The product owner left with a signed statement of work and a scope cut to 48 required cards of 53 in the Pilot release. We made the cut together on the story map, card by card, against a rule written before the session, and the deferred stories moved to Fast Follow and Unscheduled releases. The estimate came to a 237.5-hour midpoint against a 240-hour implementation budget. We built the 17 working screens in five days and demoed them three weeks after kickoff. The clickable demo became the specification the lead developer built the pilot against after my handoff, and the private-pay work has been going to production since late September.'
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
size: large
aspect: wide
grid_order: 9
visible: true
solutions:
  - title: story map and scope cut
    description: 'The product owner''s first map sorted about 40 cards by system area, so I rebuilt it as nine activities in the order people do them, from a family signing up to staff keeping watch over the program. Before the scope session I wrote one rule: a card stays in the pilot only if the journey breaks without it, or if it closes a safety, compliance, or privacy risk. We applied it card by card, and the cards that missed moved to Fast Follow and Unscheduled releases instead of being deleted, which made the cut easier to agree to.'
    media: /assets/images/case-studies/addnaide-private-pay-pilot-story-map.png
  - title: decision log
    description: 'Every session ended on a decision, and every decision went into the log with a date, who made it, and why, before it became a story card. The log kept us honest when a call moved. How a family sets up care changed eleven times on its way from a wizard to the checklist we built, and each turn is there with its reason.'
    media: /assets/images/case-studies/addnaide-private-pay-pilot-decision-log.png
  - title: agent workflow
    description: 'Sessions ran during the day. Overnight, Claude agents I wrote read the meeting summaries, checked them against the board, drafted story cards from the new decisions, regenerated the wireframes, and wrote guides for the next morning. Each agent had a narrow job and a list of things it could not touch, and nothing reached the client unless a person sent it.'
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
