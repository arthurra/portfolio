---
title: Ground Control Station
description: This NASA-sponsored challenge aimed to create an interface that helps manage several autonomous vehicles at the same time.
problem: 'NASA is exploring ways for one pilot to remotely control several aircraft at once. The challenge was to design a ground control station that lets one operator see all the vehicles clearly without feeling overwhelmed. NASA provided requirements and an existing design, which used ten wide vehicle widgets stacked over the map, each with its own set of gauges.'
role: 'Starting with NASA''s requirements and design, I redesigned the layout and created the UX, UI, and a color and icon system to show each vehicle''s status quickly. I moved from a basic outline to gray wireframes and then to final mockups in Figma during the 11-day second phase of the challenge.'
outcome: The design won the NASA-sponsored challenge. It allows one operator to monitor and control many autonomous aircraft at once while always keeping the map in view.
cover_image: /assets/images/case-studies/thumbnails/ground-control-station-thumbnail.png
color: green
category: product design
services:
  - name: UI Design
    timeline: 11 days
    tags:
      - name: Wireframes
      - name: Mockups
      - name: Icon Design
      - name: Figma
testimonial: NASA is researching future aviation operations where pilots will simultaneously control multiple aircraft remotely
cite: NASA Tournament Lab
icon: "\U0001F6EB"
tags:
  - name: Aviation
  - name: <i class="fa-solid fa-trophy-star"></i> Competition Winner
size: featured
grid_order: 10
visible: true
solutions:
  - title: ui areas outline
    description: 'Before adding any controls, I divided the screen into five areas: a navbar, an outliner, a details panel, the map with its toolbar, and a timeline. This setup is similar to the outliner, inspector, and viewport found in 3D or video tools, and it works well even as more vehicles are added.'
    media: /assets/images/case-studies/ground-control-station-ui-areas-outline.png
  - title: low-fi wireframe
    description: 'The gray wireframe showed each area: an outliner tree with expandable vehicle rows and two quick actions per row, a tabbed details rail, a map toolbar, and playback controls. Since a top-down map can''t display altitude, the timeline included an altitude-over-distance profile with a scrubber from the start.'
    media: /assets/images/case-studies/ground-control-station-low-fi-wireframe.png
  - title: hi-fi wireframe
    description: 'The high-fidelity wireframe used a dark UI and showed one vehicle in flight. It added a mode switcher for Fly, Plan, and Analyze, a Traffic View minimap, a picture-in-picture camera feed, and a status panel for GPS, signal strength, and battery.'
    media: /assets/images/case-studies/ground-control-station-hi-fi-wireframe.png
  - title: vehicle list
    description: 'The main change was to replace NASA''s ten stacked widgets with a compact vehicle list and a single details panel. Each row has a type icon, a name, a strip of color-coded status icons, and one or two contextual actions, with default, selected, and multi-select states. I designed about 65 icons in both solid and light styles for these rows.'
    media: /assets/images/case-studies/ground-control-station-vehicle-list.png
  - title: fly mode
    description: 'On the final Fly Mode screen, eleven vehicles appear in the outliner and on the map. Each vehicle on the map has a callout showing its altitude and speed, so these numbers are right next to each icon. The toolbar on the left side of the map holds the selection and flight tools, while the Traffic View and camera windows float above the map.'
    media: /assets/images/case-studies/ground-control-station-fly-mode.png
  - title: vehicle status
    description: 'When a vehicle is selected, its route is highlighted on the map and its altitude profile appears in the timeline. Vehicles can be multi-selected at the same time to highlight multiple flight plans. Vehicles that need attention are marked with red names and a warning triangle. The Vehicle Status tab shows the flight mode, a flight path toggle, and the return, land, and emergency stop commands, with Emergency Stop shown in red.'
    media: /assets/images/case-studies/ground-control-station-vehicle-status.png
  - title: instruments
    description: 'The Instruments tab shows the selected vehicle''s telemetry as familiar gauges for attitude, heading, altitude, air speed, turn rate, and vertical speed, with flight time and battery at the top. Each tab icon in the details panel matches an alert icon in the outliner, so an alert leads directly to the tab that explains it.'
    media: /assets/images/case-studies/ground-control-station-instruments.png
  - title: checklist
    description: 'The Checklist tab guides the operator through preflight checks for the selected vehicle, including hardware, battery, sensors, GPS, and radio control. Checks that are complete turn gray with a green tick, making any remaining items easy to spot.'
    media: /assets/images/case-studies/ground-control-station-checklist.png
  - title: network
    description: 'The Network tab displays the health of the selected vehicle''s connections, including GPS status with satellite count and HDOP, as well as RC and telemetry signal strength, each with its own rating. If a vehicle starts losing contact, the operator can find the reason here.'
    media: /assets/images/case-studies/ground-control-station-network.png
---

