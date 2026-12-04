---
title: Supplier Promotions
description: 'Configure 2.0 helps industry experts promote building products they trust. I designed the promotion page to highlight the three types of expertise buyers look for, and took it from simple wireframes all the way to working code for both buyers and sellers.'
problem: 'To buy a configured building product, you need input from three people: the manufacturer, who knows how the product can be set up; the local supplier, who knows if the price and lead time are fair; and the field expert, who knows why the product fits the job. Catalog-based product pages only show the manufacturer''s view. Suppliers also needed an easier way to create promotions without having to retype product data from PDFs.'
role: 'I designed the promotion experience in Configure for both buyers and suppliers, starting with wireframes and a clickable prototype, then building in-browser mockups. I wrote most of the view markup and CSS. For the seller portal, which runs on Flask, I created almost all the promotion templates. Engineers handled the logic and AI, while teammates and I co-authored the production promotion page and promoter dashboard.'
outcome: 'The promotion page moved from my in-browser mockup on September 27, 2023, to production by October 5. Features like the curation partner, supply network, and AI product insights stayed the same as in the mockups. The seller''s promotion form followed a similar process, going from mockup (February 29 to March 4, 2024) to production on March 5.'
cover_image: /assets/images/case-studies/thumbnails/supplier-promotions-thumbnail.png
illustration: /assets/images/case-studies/illustrations/supplier-promotions-illustration.svg
color: violet
category: product design
services:
  - name: UI Design
    timeline: 6 weeks
    tags:
      - name: Wireframes
      - name: Mockups
      - name: Figma
      - name: Clickable Prototype
      - name: Customer Feedback
      - name: In-Browser Mockups
  - name: Web Development
    timeline: 4 months
    tags:
      - name: HTML (Razor)
      - name: HTML (Jinja)
      - name: CSS
testimonial: 'Empowering building designers and contractors to easily compare, specify and purchase products by connecting them with local suppliers'
cite: 'Configure, Inc.'
icon: "\U0001F4E3"
tags:
  - name: Construction
  - name: E-commerce
size: small
grid_order: 8
visible: true
solutions:
  - title: three kinds of expertise
    description: 'Early in the process, I listed out what the page needed to show, right next to the wireframes in Figma. The manufacturer knows how a product can be configured. The supplier knows if the price and lead time are fair. The promoter knows why the product solves the problem. The final page gives each expert their own column.'
    media: /assets/images/case-studies/supplier-promotions-three-kinds-of-expertise.png
  - title: project to promotion
    description: 'Across about 90 gray wireframes, the page moved from a project page, to a product page, to a supplier-led opportunity page, and finally to a page led by the promoter. The promoter-led version is the one that shipped, with the promoter on the left, the product and its options in the center, and local suppliers on the right.'
    media: /assets/images/case-studies/supplier-promotions-project-to-promotion.png
  - title: promotion details
    description: 'About 30 branded mockups followed, then a clickable prototype where you can pick a local supplier and compare price and shipping. The prototype went in front of potential customers to get their feedback and gauge market interest.'
    media: /assets/images/case-studies/supplier-promotions-promotion-details.png
  - title: skinny skeleton
    description: 'Beside the full page I cut a skinny skeleton, the thinnest promotion that still works from promoter to supplier to checkout. I built it as an in-browser mockup in October 2023, days after my mockup of the full page.'
    media: /assets/images/case-studies/supplier-promotions-skinny-skeleton.png
  - title: dashboard requirements
    description: 'Before drawing the promoter dashboard, I listed what a promoter would want to know, from views and shares to purchases and commission revenue, then tried four layouts against that list. We dropped commission tracking because the information was too sensitive to track, so the shipped dashboards count views, shares, and purchases instead.'
    media: /assets/images/case-studies/supplier-promotions-dashboard-requirements.png
  - title: seller promotions page
    description: 'On the seller portal, a supplier''s promotions page leads with those counts for the last 7 days, 30 days, or all time, with a card for each promotion below and a badge on the ones their company owns. I wrote the templates for the page, its stats, and its cards.'
    media: /assets/images/case-studies/supplier-promotions-seller-promotions-page.png
  - title: create a promotion
    description: 'A promotion is a name, some media, and a list of products, each with an optional lead time and promo price. Suppliers can reorder both lists with the arrow buttons. I mocked the form up in the browser first, and the production form shipped the next day.'
    media: /assets/images/case-studies/supplier-promotions-create-a-promotion.png
  - title: friendly failure states
    description: 'Suppliers can add products by dropping in a PDF, and Configure''s AI pulls out the product details. When it can''t read a file, the modal says so plainly and offers a way forward. The second round of wireframes made that copy friendlier, and the built modal kept it word for word.'
    media: /assets/images/case-studies/supplier-promotions-friendly-failure-states.png
---

