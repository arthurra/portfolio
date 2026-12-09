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
size: large
aspect: wide
grid_order: 8
visible: true
solutions:
  - title: three kinds of expertise
    description: 'Early in the process, I listed out what the page needed to show, right next to the wireframes in Figma. The manufacturer knows how a product can be configured. The supplier knows if the price and lead time are fair. The promoter knows why the product solves the problem. The final page gives each expert their own column.'
    media: /assets/images/case-studies/supplier-promotions-three-kinds-of-expertise.png
  - title: project to promotion
    description: 'Over about 90 gray wireframes, the page evolved from a project page to a product page, then to a supplier-led opportunity page, and finally to a promoter-led page. The version we shipped put the promoter on the left, the product and its options in the center, and local suppliers on the right.'
    media: /assets/images/case-studies/supplier-promotions-project-to-promotion.png
  - title: promotion details
    description: 'Next, I created about 30 branded mockups, followed by a clickable prototype that let users pick a local supplier and compare prices and shipping. I shared the prototype with potential customers to get feedback and see how much interest there was.'
    media: /assets/images/case-studies/supplier-promotions-promotion-details.png
  - title: skinny skeleton
    description: 'Alongside the full page, I created a slimmed-down version. The simplest promotion flow still worked from promoter to supplier to checkout. I built this as an in-browser mockup in October 2023, just days after finishing the full-page static mockup.'
    media: /assets/images/case-studies/supplier-promotions-skinny-skeleton.png
  - title: dashboard requirements
    description: 'Before designing the promoter dashboard, I made a list of what promoters would want to see, like views, shares, purchases, and commission revenue, and tested four layouts based on that list. We decided not to track commission revenue because it was too sensitive, so the final dashboards show views, shares, and purchases.'
    media: /assets/images/case-studies/supplier-promotions-dashboard-requirements.png
  - title: seller promotions page
    description: 'On the seller portal, the supplier''s promotions page shows counts for the last 7 days, 30 days, or all time at the top. Each promotion has its own card below, and company-owned promotions have a badge. I wrote the templates for the page, the stats, and the cards.ds.'
    media: /assets/images/case-studies/supplier-promotions-seller-promotions-page.png
  - title: create a promotion
    description: 'A promotion includes a name, some media, and a list of products, each with an optional lead time and promo price. Suppliers can reorder both lists using arrow buttons. I first mocked up the form in the browser, and the production version shipped the next day.'
    media: /assets/images/case-studies/supplier-promotions-create-a-promotion.png
  - title: friendly failure states
    description: 'Suppliers can add products by dropping in a PDF, and Configure''s AI extracts the product details. If the system can''t read a file, the modal clearly explains the issue and suggests what to do next. In the second round of wireframes, I made this message friendlier, and the final modal used the same wording.'
    media: /assets/images/case-studies/supplier-promotions-friendly-failure-states.png
---

