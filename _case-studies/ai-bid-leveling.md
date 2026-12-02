---
title: AI Bid Leveling
description: >-
  Bid Day turns a stack of vendor quotes into a side-by-side comparison against
  the engineer's equipment schedule, so a contractor can see which bids actually
  match what was specified before picking a winner. I designed it for Configure
  and wrote most of its view markup.
problem: >-
  On bid day, a mechanical contractor gets a pile of vendor quote PDFs and has
  to check each one against the engineer's equipment schedule, the Basis of
  Design. Leveling those bids was manual work: reading every quote line by
  line and matching each item to a tag on the schedule. The lowest number on
  the page was easy to find. Knowing whether it quoted the equipment that was
  actually specified was the hard part.
role: >-
  I designed Bid Day at Configure, from the first wireframes through the
  shipped screens, and wrote 83% of the view markup in Razor plus the stylesheet
  that themes Blazorise and Bootstrap 5, across 581 of the app's 958 commits.
  Configure's engineers built the PDF parsing, the risk scoring, and the LLM
  summaries that my screens display.
outcome: >-
  Bid Day shipped at bidday.ai on Blazor WebAssembly. The comparison page went
  live in the app nine days after the first wireframes, and selections, risk
  pills, and the AI summary report followed by April 2025. The same codebase
  also ran a second app type for submittals.
cover_image: /assets/images/case-studies/thumbnails/ai-bid-leveling-thumbnail.png
category: product design
services:
  - name: UI Design
    timeline: 6 weeks
    tags:
      - name: UI Flow Outline
      - name: Wireframes
      - name: MVP Scoping
      - name: Figma
  - name: Web Development
    timeline: 5 months
    tags:
      - name: HTML (Razor)
      - name: CSS
      - name: Blazor WebAssembly
      - name: Blazorise
testimonial: >-
  Empowering building designers and contractors to easily compare, specify and
  purchase products by connecting them with local suppliers
cite: "Configure, Inc."
icon: "\U00002696\uFE0F"
color: red
tags:
  - name: Construction
  - name: AI
visible: true
size: large
grid_order: 10
aspect: tall
solutions:
  - title: skinny mvp
    description: >-
      Before drawing the whole product, I asked what a contractor needs on
      bid day and nothing more. The answer was a short path: bring in the
      quotes, let the system read them, check what it found, and pick a winner
      for each line. I wireframed that path as a skinny MVP right next to a
      fuller version with projects, the Basis of Design, and manual entry, so
      the team could see what we'd be putting off and agree on what to build
      first.
    media: /assets/images/case-studies/ai-bid-leveling-skinny-mvp.png
  - title: comparison exploration
    description: >-
      I worked through six rounds of the comparison model in Figma. An early
      matrix put equipment tags in rows and vendors in columns, and a later
      round tried a drill-in per tag that listed every vendor's price for one
      item. The drill-in was dropped, and the matrix is what shipped.
    media: /assets/images/case-studies/ai-bid-leveling-comparison-exploration.png
  - title: price score
    description: >-
      The December wireframes rated each vendor's product with a Price Score
      slider, from Average to Very Good, and price-rank arrows in the matrix.
      Red chips flagged where a quote strayed from the schedule, like a unit
      quoted at 8000 CFM or with gas heat. Those chips turned out to be the
      part worth keeping.
    media: /assets/images/case-studies/ai-bid-leveling-price-score.png
  - title: document guidelines
    description: >-
      Every comparison starts with an upload, and the AI can only read what it
      is given. Document Guidelines sit right on the upload form and tell
      people which file types work, to trim quotes to the relevant pages, and
      that clean product tables get the best results. Each screen from here on
      shows the shipped app with invented sample data.
    media: /assets/images/case-studies/ai-bid-leveling-document-guidelines.png
  - title: basis of design
    description: >-
      The Basis of Design tab lists every tagged item pulled from the engineer's
      schedule, grouped by source file. Opening a tag shows its details beside
      the original PDF, so anyone can check the extraction against the page it
      came from.
    media: /assets/images/case-studies/ai-bid-leveling-basis-of-design.png
  - title: quote details
    description: >-
      Each quote opens to an AI-written summary of what it covers and leaves
      out, then its packages with prices and risk notes, next to the quote PDF.
      Flagged lines carry a warning icon, so the estimator reads the lines that
      need attention first.
    media: /assets/images/case-studies/ai-bid-leveling-quote-details.png
  - title: risk pills
    description: >-
      This is where the plan changed. Reliable pricing data was hard to get, so
      a Price Score couldn't be trusted. We pivoted to the question the data
      could answer: does each quoted product fit the design? Every price in the
      Compare matrix became a Low, Medium, or High risk pill, with categories no
      quote covers called out at the top and a selection total that updates as
      the buyer picks winners.
    media: /assets/images/case-studies/ai-bid-leveling-risk-pills.png
  - title: risk reasons
    description: >-
      Selecting a row slides out panels that set the Basis of Design beside
      every vendor's package. A risky package gets a red border and a written
      reason for each flagged product, like an air handler quoted at 6,000 CFM
      against 8,000 scheduled. A pill says how worried to be, and the reason
      says why, so the buyer can trust or challenge it.
    media: /assets/images/case-studies/ai-bid-leveling-risk-reasons.png
  - title: summary report
    description: >-
      The AI summary report pulls the whole project into one page: what the
      schedule asked for, what each quote covered, where the risks are, and a
      recommended award. I laid out the report from real model output in
      Figma first, then built it as summary cards that render the model's
      markdown. The comparison exports to CSV or JSON when the team is ready
      to award.
    media: /assets/images/case-studies/ai-bid-leveling-summary-report.png
---
