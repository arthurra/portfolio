---
title: Configure Design System
description: >-
  Configure's marketplace and seller tools were built on one design system: design tokens,
  components and layouts, written in Sass and shipped as one stylesheet. It ran two apps on two
  stacks and kept them looking like one product.
problem: >-
  Configure grew from the Atlas proof of concept into a construction procurement marketplace, with
  a buyer platform, supplier storefronts and seller tools. The apps were built at different times,
  on two stacks, by three engineers and me. With a team that small, we couldn't style each new
  screen from scratch, and two stacks made it easy for the apps to drift apart.
role: >-
  I designed and built the system over five years as Configure's one designer, working with three
  engineers. I set the token scales, designed the components and wrote the Sass, with a usage
  example in each partial. Then I built the apps' interfaces and front end from it, first in Blazor
  and later in Flask, while the engineers connected them to the back end.
outcome: >-
  About 450 views and components in the apps were built from the system. When the seller portal
  moved from Blazor to Flask in 2024, it loaded the same compiled stylesheet and kept the same look,
  and the whole system is 35 KB compressed.<br /> <a href="https://arthurra.github.io/configure-design-system/" class="button u-mt-100">Browse the Design System</a>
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
color: yellow
tags:
  - name: Construction
visible: false
size: large
aspect: wide
solutions:
  - phase: The foundations
    title: the foundations
    description: >-
      Every value in the system starts as a design token: seven color hues of 12 steps, a type
      scale in DM Sans and Barlow, a spacing scale and a set of easing curves. The styles take
      their values from the tokens instead of hard-coding them, so a change to one token reaches
      every part that uses it.
    media: /assets/images/case-studies/configure-design-system-the-foundations.png
    media_alt: 'The foundations panel: seven rows of color swatches from light to dark, a type sample in DM Sans, a spacing scale drawn as orange bars, and eight easing curves.'
  - phase: The foundations
    title: color roles
    description: >-
      Components reach for roles like primary, success and danger rather than raw hues. Each role
      points to steps of a hue that were chosen for their contrast, and a white label only sits on
      a step that passes 4.5:1, so a button or tag stays readable in every intent.
    media: /assets/images/case-studies/configure-design-system-color-roles.png
    media_alt: 'The intent roles: primary, secondary, success, warning, danger and info, each a row of swatches showing its step, the hue token it points to and its contrast with white.'
  - phase: The components
    title: button intents
    description: >-
      Buttons are pills, and color carries the intent, from a quiet default to danger. An outline
      button sits beside a filled one for the secondary action. The call to action is the
      exception: one per screen, with a solid fill and an arrow, so the next step is easy to find.
    media: /assets/images/case-studies/configure-design-system-button-intents.png
    media_alt: 'Button examples: six intent buttons such as Request Quote and Approve Order, four call-to-action buttons with arrow chips, and two outline buttons.'
  - phase: The components
    title: plain markup
    description: >-
      A component is semantic HTML with BEM class names: the block, its parts and its variations.
      No framework is needed, so the same markup works in a Razor view or a Jinja template, and
      each partial carries an example to copy.
    media: /assets/images/case-studies/configure-design-system-plain-markup.png
    media_alt: 'The call-to-action buttons with their markup below: four button elements, each with the classes button, an intent modifier and button--cta.'
  - phase: The system at work
    title: marketplace cart
    description: >-
      In the Configure marketplace, the Blazor app that grew out of the Atlas proof of concept, a
      buyer can check out with several suppliers from one cart. The cards, tables, quantity fields
      and checkout buttons all come from the system. Shown here with sample data.
    media: /assets/images/case-studies/configure-design-system-marketplace-cart.png
    media_alt: 'The marketplace cart on the dark textured background: a cart total, and a card for each supplier with a table of products, quantity fields and a Checkout button.'
  - phase: The system at work
    title: seller quote
    description: >-
      The seller tools moved from Blazor to Flask in 2024. The Flask app loaded the same compiled
      stylesheet, so a seller's quote is made of the same cards, tabs, tables and buttons as the
      buyer's cart, and the two apps still read as one product. Shown here with sample data.
    media: /assets/images/case-studies/configure-design-system-seller-quote.png
    media_alt: 'A quote in the seller tools: the title and description with tabs for products, attachments and discussion, a products table with lead times and line totals, and a card with the customers, the total and a Publish button.'
---
