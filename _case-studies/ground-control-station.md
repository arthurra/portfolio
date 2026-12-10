---
title: Ground Control Station
description: This NASA-sponsored challenge aimed to create an interface that helps manage several autonomous vehicles at the same time.
problem: 'NASA is exploring ways for one pilot to remotely control several aircraft at once. The challenge was to design a ground control station that lets one operator see all the vehicles clearly without feeling overwhelmed. NASA provided requirements and an existing design, which used ten wide vehicle widgets stacked over the map, each with its own set of gauges.'
role: 'Starting with NASA''s requirements and design, I redesigned the layout and created the UX, UI, and a color and icon system to show each vehicle''s status quickly. I moved from a basic outline to gray wireframes and then to final mockups in Figma during the 11-day second phase of the challenge.'
outcome: The design won the NASA-sponsored challenge. It allows one operator to monitor and control many autonomous aircraft at once while always keeping the map in view.
results:
  - figure: 11 days
    label: from outline to final mockups
  - figure: 10 widgets
    label: replaced by one list and panel
  - figure: 5 screen areas
    label: set before any controls
  - figure: '~65 icons'
    label: in solid and light styles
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
client_note: my design won their challenge!
icon: "\U0001F6EB"
tags:
  - name: Aviation
  - name: <i class="fa-solid fa-trophy-star"></i> Competition Winner
size: featured
grid_order: 1
visible: true
solutions:
  - phase: Lay out the screen
    title: ui areas outline
    description: 'Before adding any controls, I divided the screen into five areas: a navbar, an outliner, a details panel, the map with its toolbar, and a timeline. This setup is similar to the outliner, inspector, and viewport found in 3D or video tools, and it works well even as more vehicles are added.'
    media: /assets/images/case-studies/ground-control-station-ui-areas-outline.png
    media_alt: 'A gray block layout of the five screen areas: a workspace navbar across the top, the outliner and element details panel stacked on the left, the map with its toolbar filling the right, and a timeline along the bottom.'
  - phase: Lay out the screen
    title: low-fi wireframe
    description: 'The gray wireframe showed each area: an outliner tree with expandable vehicle rows and two quick actions per row, a tabbed details rail, a map toolbar, and playback controls. Since a top-down map can''t display altitude, the timeline included an altitude-over-distance profile with a scrubber from the start.'
    media: /assets/images/case-studies/ground-control-station-low-fi-wireframe.png
    media_alt: 'A gray wireframe with an outliner of expandable vehicle rows, each with two action buttons, a tabbed details rail below it, a three-button map toolbar, and a timeline with playback controls and an altitude-over-distance profile.'
  - phase: Lay out the screen
    title: hi-fi wireframe
    description: 'The high-fidelity wireframe used a dark UI and showed one vehicle in flight. It added a mode switcher for Fly, Plan, and Analyze, a Traffic View minimap, a picture-in-picture camera feed, and a status panel for GPS, signal strength, and battery.'
    media: /assets/images/case-studies/ground-control-station-hi-fi-wireframe.png
    media_alt: 'A dark wireframe in Fly mode with one vehicle on a satellite map, a Traffic View minimap and camera feed over the map, a Vehicle Status panel listing GPS, signal strength and battery, and the altitude profile in the timeline.'
  - phase: Replace the widgets
    title: vehicle list
    description: 'The main change was to replace NASA''s ten stacked widgets with a compact vehicle list and a single details panel. Each row has a type icon, a name, a strip of color-coded status icons, and one or two contextual actions, with default, selected, and multi-select states. I designed about 65 icons in both solid and light styles for these rows.'
    media: /assets/images/case-studies/ground-control-station-vehicle-list.png
    media_alt: 'The vehicle list with eleven rows, each showing a type icon, a name, color-coded status icons and one or two action buttons, beside its default, selected and multi-select row states and two rows of the icon set.'
  - phase: Replace the widgets
    title: fly mode
    description: 'On the final Fly Mode screen, eleven vehicles appear in the outliner and on the map. Each vehicle on the map has a callout showing its altitude and speed, so these numbers are right next to each icon. The toolbar on the left side of the map holds the selection and flight tools, while the Traffic View and camera windows float above the map.'
    media: /assets/images/case-studies/ground-control-station-fly-mode.png
    media_alt: 'The Fly Mode screen with eleven vehicles in the outliner and on a dark satellite map, each map icon labeled with its altitude and speed, a column of tools on the left of the map, and the Traffic View and camera windows floating above it.'
  - phase: Fill in the details panel
    title: vehicle status
    description: 'When a vehicle is selected, its route is highlighted on the map and its altitude profile appears in the timeline. Vehicles can be multi-selected at the same time to highlight multiple flight plans. Vehicles that need attention are marked with red names and a warning triangle. The Vehicle Status tab shows the flight mode, a flight path toggle, and the return, land, and emergency stop commands, with Emergency Stop shown in red.'
    media: /assets/images/case-studies/ground-control-station-vehicle-status.png
    media_alt: 'Fly Mode with vehicles 5 through 9 multi-selected and vehicle 5''s route highlighted on the map and in the altitude timeline. The Vehicle Status tab shows flight mode, a flight path toggle, Return, Land and a red Emergency Stop button.'
  - phase: Fill in the details panel
    title: instruments
    description: 'The Instruments tab shows the selected vehicle''s telemetry as familiar gauges for attitude, heading, altitude, air speed, turn rate, and vertical speed, with flight time and battery at the top. Each tab icon in the details panel matches an alert icon in the outliner, so an alert leads directly to the tab that explains it.'
    media: /assets/images/case-studies/ground-control-station-instruments.png
    media_alt: 'The Instruments tab for vehicle 5: flight time 8:42 and battery at 100% above gauges for attitude, heading, altitude at 20 m, air speed at 4.6 m/s, turn coordinator and vertical speed.'
  - phase: Fill in the details panel
    title: checklist
    description: 'The Checklist tab guides the operator through preflight checks for the selected vehicle, including hardware, battery, sensors, GPS, and radio control. Checks that are complete turn gray with a green tick, making any remaining items easy to spot.'
    media: /assets/images/case-studies/ground-control-station-checklist.png
    media_alt: 'The Checklist tab for vehicle 1, with the sensors and GPS checks ticked and grayed out, and the hardware, battery and radio control checks still open with their sub-items listed.'
  - phase: Fill in the details panel
    title: network
    description: 'The Network tab displays the health of the selected vehicle''s connections, including GPS status with satellite count and HDOP, as well as RC and telemetry signal strength, each with its own rating. If a vehicle starts losing contact, the operator can find the reason here.'
    media: /assets/images/case-studies/ground-control-station-network.png
    media_alt: 'The Network tab for vehicle 1, showing GPS status Good with 10 satellites and an HDOP of 1.2, and RC and telemetry signal strength both rated Good.'
---

