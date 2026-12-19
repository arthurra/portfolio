---
title: Configure Design System
description: >-
  I built Configure's design system in code, so there was no handoff from Figma to development.
  Features were designed, prototyped, and built right in the app. One shared stylesheet kept apps
  on two stacks looking like one product.
problem: >-
  Configure grew from the Atlas proof of concept and launched in 2023 as a construction procurement
  marketplace. It had a buyer platform, supplier storefronts, and seller tools. Three engineers and
  I built these apps at different times, on two stacks. With a team that small, we couldn't style
  each new screen from scratch. Two stacks also made it easy for the apps to drift apart.
role: >-
  Over five years, I designed and built the system as Configure's only designer, working with
  three engineers. I set the token scales, designed the components, and wrote the Sass. Each
  partial has a usage example. I designed and prototyped new features right in the app. Then, I
  built their interfaces and front end from the system, first in Blazor and later in Flask. The
  engineers connected them to the back end.
outcome: >-
  About 450 views and components in the apps were built from the system. It was easy to use, and it
  scaled. Engineers who didn't usually build front ends could pick it up and use it well. When the
  seller tools moved from Blazor to Flask in 2024, they loaded the same compiled stylesheet and
  kept the same look.<br /> <a href="https://arthurra.github.io/configure-design-system/" class="button u-mt-100">Browse the Design System</a>
results:
  - figure: '208'
    label: design tokens
  - figure: '49'
    label: components and form elements
  - figure: About 450
    label: views and components built from them
  - figure: 2 stacks
    label: Blazor and Flask on one stylesheet
cover_image: /assets/images/case-studies/thumbnails/configure-design-system-thumbnail.png
category: product design
services:
  - name: UI Design
    timeline: 5 years
    tags:
      - name: Design Tokens
      - name: Component Design
      - name: Accessibility
  - name: Web Development
    timeline: 5 years
    tags:
      - name: Sass
      - name: CSS Custom Properties
      - name: BEM
testimonial: >-
  Empowering building designers and contractors to easily compare, specify and purchase products by
  connecting them with local suppliers
cite: "Configure, Inc."
icon: "\U0001F3A8"
color: purple
tags:
  - name: Construction
visible: true
size: featured
grid_order: 3
solutions:
  - phase: The foundations
    title: the foundations
    description: >-
      Every value in the system starts as a design token: seven color hues of 12 steps, a type
      scale in DM Sans and Barlow, a spacing scale, and a set of easing curves. The styles use the
      tokens instead of hard-coded values. A change to one token updates every part that uses it.
    media: /assets/images/case-studies/configure-design-system-the-foundations.png
    media_alt: 'The foundations panel: seven rows of color swatches from light to dark, a type sample in DM Sans, a spacing scale drawn as orange bars, and eight easing curves.'
  - phase: The foundations
    title: color roles
    description: >-
      Where a role fits, components use roles like primary, success, and danger instead of raw
      hues. Each role points to steps of a hue that I picked for contrast. A white label only goes
      on a step that passes 4.5:1, so buttons and tags stay readable in every color.
    media: /assets/images/case-studies/configure-design-system-color-roles.png
    media_alt: 'The intent roles: primary, secondary, success, warning, danger and info, each a row of swatches showing its step, the hue token it points to and its contrast with white.'
  - phase: The components
    title: button intents
    description: >-
      Buttons are pill-shaped, and their color shows the intent, from default to danger. For a
      secondary action, an outline button goes next to a filled one. The call to action is
      different. There's only one per screen, with a solid fill and an arrow, so the next step is
      easy to find.
    media: /assets/images/case-studies/configure-design-system-button-intents.png
    media_alt: 'Button examples: six intent buttons such as Request Quote and Approve Order, four call-to-action buttons with arrow chips, and two outline buttons.'
  - phase: The components
    title: plain markup
    description: >-
      A component is semantic HTML with BEM class names. A card is the block. Its header, body, and
      footer are its parts, each in the HTML element that fits. It needs no framework, so the same
      markup works in a Razor view or a Jinja template. Each partial includes a usage example that
      engineers can copy.
    media: /assets/images/case-studies/configure-design-system-plain-markup.png
    media_alt: 'A quote card on the dark app background, with its markup below: a div with the class card holding a header, a section and a footer, with the classes card__header, card__title, card__body and card__footer.'
  - phase: The system at work
    title: marketplace cart
    description: >-
      In the Configure marketplace, buyers can check out with several suppliers from one cart. I
      built its cards, tables, quantity fields, and checkout buttons from the system in Blazor.
      Shown here with sample data.
    media: /assets/images/case-studies/configure-design-system-marketplace-cart.png
    media_alt: 'The marketplace cart on the dark textured background: a cart total, and a card for each supplier with a table of products, quantity fields and a Checkout button.'
  - phase: The system at work
    title: seller quote
    description: >-
      The seller tools moved from Blazor to Flask in 2024 and loaded the same compiled stylesheet.
      A seller's quote uses the same cards, tabs, tables, and buttons as the buyer's cart, so the
      apps still look like one product. Shown here with sample data.
    media: /assets/images/case-studies/configure-design-system-seller-quote.png
    media_alt: 'A quote in the seller tools: the title and description with tabs for products, attachments and discussion, a products table with lead times and line totals, and a card with the customers, the total and a Publish button.'
---
