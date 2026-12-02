---
title: Supplier Promotions
description: >-
  Configure 2.0 let industry experts promote the building products they trust.
  I designed the promotion page around the three kinds of expertise a buyer
  needs, then carried it from gray wireframes into code on both sides of the
  marketplace.
problem: >-
  Buying a configured building product takes knowledge that lives with three
  different people. The manufacturer knows how the product can be configured,
  the local supplier knows whether a price and lead time are fair, and the
  expert in the field knows why this product suits the job. A product page
  built from a catalog carries only the first. Suppliers also needed a way to
  put a promotion together without retyping product data from PDFs.
role: >-
  I designed the promotion experience for both buyers and suppliers in
  Configure, from wireframes and a clickable prototype to in-browser mockups,
  and wrote much of the view markup and CSS. On the seller portal, a Flask
  app, I wrote nearly all of the promotion templates. Engineers built the
  logic and the AI behind it. Teammates built the production promotion page and
  the promoter dashboard in Configure, and I co-authored both.
outcome: >-
  The promotion page went from my in-browser mockup on September 27, 2023 to
  production on October 5, with the curation partner, supply network, and AI
  product insights callouts from the mockups intact. The seller's promotion
  form followed the same path, mocked up from February 29 to March 4, 2024 and
  in production on March 5.
cover_image: /assets/images/case-studies/thumbnails/supplier-promotions-thumbnail.png
category: product design
services:
  - name: UI Design
    timeline: Sept 2023 to Mar 2024
    tags:
      - name: Wireframes
      - name: Mockups
      - name: Figma
      - name: Clickable Prototype
      - name: Customer Feedback
      - name: In-Browser Mockups
  - name: Web Development
    timeline: Sept 2023 to Mar 2024
    tags:
      - name: HTML (Razor)
      - name: HTML (Jinja)
      - name: CSS
testimonial: >-
  Empowering building designers and contractors to easily compare, specify and
  purchase products by connecting them with local suppliers
cite: "Configure, Inc."
icon: "\U0001F3F7"
color: violet
tags:
  - name: Construction
  - name: E-commerce
visible: true
size: small
grid_order: 7
solutions:
  - title: three kinds of expertise
    description: >-
      Early on I wrote down, right beside the wireframes on the Figma canvas,
      what this page had to carry. The manufacturer knows how a product can be
      configured. The supplier knows whether the price and lead time are fair.
      The promoter knows why this product fits the problem. The final page
      gives each of them a column.
    media: /assets/images/case-studies/supplier-promotions-three-kinds-of-expertise.png
  - title: project to promotion
    description: >-
      Across about 90 gray wireframes, the page moved from a project page, to a
      product page, to a supplier-led opportunity page, and finally to a page
      led by the promoter. The promoter-led version is the one that shipped,
      with the promoter on the left, the product and its options in the
      center, and local suppliers on the right.
    media: /assets/images/case-studies/supplier-promotions-project-to-promotion.png
  - title: promotion details
    description: >-
      About 30 branded mockups followed, then a clickable prototype where you
      can pick a local supplier and compare price and shipping. The prototype
      went in front of potential customers to get their feedback and gauge
      market interest.
    media: /assets/images/case-studies/supplier-promotions-promotion-details.png
  - title: skinny skeleton
    description: >-
      Beside the full page I cut a skinny skeleton, the thinnest promotion that
      still works from promoter to supplier to checkout. I built it as an
      in-browser mockup in October 2023, days after my mockup of the full
      page.
    media: /assets/images/case-studies/supplier-promotions-skinny-skeleton.png
  - title: dashboard requirements
    description: >-
      Before drawing the promoter dashboard, I listed what a promoter would
      want to know, from views and shares to purchases and commission revenue,
      then tried four layouts against that list. We dropped commission
      tracking because the information was too sensitive to track, so the
      shipped dashboards count views, shares, and purchases instead.
    media: /assets/images/case-studies/supplier-promotions-dashboard-requirements.png
  - title: seller promotions page
    description: >-
      On the seller portal, a supplier's promotions page leads with those
      counts for the last 7 days, 30 days, or all time, with a card for each
      promotion below and a badge on the ones their company owns. I wrote the
      templates for the page, its stats, and its cards.
    media: /assets/images/case-studies/supplier-promotions-seller-promotions-page.png
  - title: create a promotion
    description: >-
      A promotion is a name, some media, and a list of products, each with an
      optional lead time and promo price. Suppliers can reorder both lists with
      the arrow buttons. I mocked the form up
      in the browser first, and the production form shipped the next day.
    media: /assets/images/case-studies/supplier-promotions-create-a-promotion.png
  - title: friendly failure states
    description: >-
      Suppliers can add products by dropping in a PDF, and Configure's AI
      pulls out the product details. When it can't read a file, the modal says
      so plainly and offers a way forward. The second round of wireframes made
      that copy friendlier, and the built modal kept it word for word.
    media: /assets/images/case-studies/supplier-promotions-friendly-failure-states.png
illustration: /assets/images/case-studies/illustrations/supplier-promotions-illustration.svg
---
