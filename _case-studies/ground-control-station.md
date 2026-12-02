---
title: Ground Control Station
description: >-
  The goal of this NASA sponsored challenge was to design an effective interface
  for simultaneously managing multiple autonomous vehicles.
problem: >-
  NASA is researching future aviation operations where a single pilot controls
  multiple aircraft remotely at once. The challenge was to design a ground
  control station that gives one operator a clear picture of many vehicles
  without overwhelming them. NASA supplied the requirements and an existing
  design that stacked ten wide vehicle widgets over the map, one per vehicle,
  each with its own full set of gauges.
role: >-
  I worked from NASA's requirements and their existing design, then rethought
  the layout and designed the UX, the UI, and the icon and color system that
  signals each vehicle's status at a glance. I took it from a layout outline
  through gray wireframes to the final mockups in Figma for the challenge's
  11-day second phase.
outcome: >-
  The design won the NASA-sponsored challenge. It was built to let one operator
  monitor and control many autonomous aircraft at once without losing sight of
  the map.
cover_image: /assets/images/case-studies/thumbnails/ground-control-station-thumbnail.png
category: product design
services:
  - name: UI Design
    timeline: 11 days
    tags:
      - name: Wireframes
      - name: Mockups
      - name: Icon Design
      - name: Figma
testimonial: >-
  NASA is researching future aviation operations where pilots will
  simultaneously control multiple aircraft remotely
cite: NASA Tournament Lab
icon: "\U0001F6EB"
color: green
tags:
  - name: Aviation
  - name: <i class="fa-solid fa-trophy-star"></i> Competition Winner
size: featured
grid_order: 10
visible: true
solutions:
  - title: ui areas outline
    description: >-
      Before drawing a single control, I split the screen into five zones: a
      navbar, an outliner, a details panel, the map with its toolbar, and a
      timeline. It works like the outliner, inspector, and viewport of a 3D or
      video tool, a structure that holds up as the number of vehicles grows.
    media: /assets/images/case-studies/ground-control-station-ui-areas-outline.png
  - title: low-fi wireframe
    description: >-
      The gray wireframe filled in each zone: an outliner tree with expandable
      vehicle rows and two quick actions per row, a tabbed details rail, a map
      toolbar, and playback controls. A top-down map can't show altitude, so
      the timeline carried an altitude-over-distance profile with a scrubber
      from this very first wireframe.
    media: /assets/images/case-studies/ground-control-station-low-fi-wireframe.png
  - title: hi-fi wireframe
    description: >-
      The high-fidelity wireframe moved to a dark UI with one vehicle in
      flight. It added the Fly, Plan, and Analyze mode switcher, a Traffic View
      minimap, a picture-in-picture camera feed, and a status panel for GPS,
      signal strength, and battery.
    media: /assets/images/case-studies/ground-control-station-hi-fi-wireframe.png
  - title: vehicle list
    description: >-
      The biggest decision was replacing NASA's ten stacked widgets with a
      compact vehicle list and a single details panel. Each row carries a type
      icon, a name, a strip of color-coded status icons, and one or two
      contextual actions, with default, selected, and multi-select states. The
      rows draw on a set of about 65 icons I designed in solid and light
      weights.
    media: /assets/images/case-studies/ground-control-station-vehicle-list.png
  - title: fly mode
    description: >-
      In the final Fly Mode screen, eleven vehicles share the outliner and the
      map. Every vehicle on the map carries a callout with its altitude and
      speed, so those numbers sit right beside each icon. The toolbar along the
      map's left edge holds the selection and flight tools, and the Traffic
      View and camera windows float over the map.
    media: /assets/images/case-studies/ground-control-station-fly-mode.png
  - title: vehicle status
    description: >-
      Selecting Vehicle 5 highlights its route on the map and its altitude
      profile in the timeline, with Vehicles 6 through 9 multi-selected
      alongside it. Red names and a warning triangle flag the vehicles that
      need attention. The Vehicle Status tab holds the flight mode, a flight
      path toggle, and the return, land, and emergency stop commands, with
      Emergency Stop set apart in red.
    media: /assets/images/case-studies/ground-control-station-vehicle-status.png
  - title: instruments
    description: >-
      The Instruments tab turns the selected vehicle's telemetry into familiar
      gauges for attitude, heading, altitude, air speed, turn rate, and
      vertical speed, with flight time and battery across the top. Each tab
      icon in the details panel matches an alert icon in the outliner, so an
      alert points straight to the tab that explains it.
    media: /assets/images/case-studies/ground-control-station-instruments.png
  - title: checklist
    description: >-
      The Checklist tab walks the operator through preflight checks for the
      selected vehicle: hardware, battery, sensors, GPS, and radio control.
      Passed checks gray out with a green tick, so whatever is left to confirm
      stands out.
    media: /assets/images/case-studies/ground-control-station-checklist.png
  - title: network
    description: >-
      The Network tab shows the health of the selected vehicle's links: GPS
      status with satellite count and HDOP, plus RC and telemetry signal
      strength, each with its own signal rating. When a vehicle starts losing
      contact, this is where the operator sees why.
    media: /assets/images/case-studies/ground-control-station-network.png
---
