---
title: AI Bid Leveling
description: 'Bid Day takes vendor quotes and lines them up next to the engineer''s equipment schedule, making it easy for contractors to see which bids match the specs before choosing a winner. I designed it for Configure and wrote most of the view markup.'
problem: 'On bid day, a mechanical contractor receives a stack of vendor quote PDFs and needs to check each one against the engineer''s equipment schedule, called the Basis of Design. Comparing these bids used to mean reading every quote line by line and matching each item to a tag on the schedule. Finding the lowest price was simple, but figuring out if it matched the specified equipment was much harder.'
role: 'At Configure, I designed Bid Day from the first wireframes to the final screens and wrote the view markup in Razor, along with the stylesheet for Blazorise and Bootstrap 5. I made over half of the app''s total commits. The engineers at Configure handled the PDF parsing, risk scoring, and LLM summaries that my screens display.'
outcome: 'Bid Day launched at bidday.ai using Blazor WebAssembly. The comparison page was live just nine days after the first wireframes. Features like selections, risk pills, and the AI summary report were added by April 2025. The same codebase also powered a second app for submittals.'
cover_image: /assets/images/case-studies/thumbnails/ai-bid-leveling-thumbnail.png
color: red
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
testimonial: 'Empowering building designers and contractors to easily compare, specify and purchase products by connecting them with local suppliers'
cite: 'Configure, Inc.'
icon: ⚖️
tags:
  - name: Construction
  - name: AI
size: large
aspect: tall
grid_order: 12
visible: true
solutions:
  - title: skinny mvp
    description: 'Before designing the full product, I focused on what a contractor actually needs on bid day. The process was simple: upload the quotes, let the system read them, check the results, and pick a winner for each line. I wireframed this as a skinny MVP alongside a more complete version with projects, the Basis of Design, and manual entry, so the team could see what we were postponing and agree on what to build first.'
    media: /assets/images/case-studies/ai-bid-leveling-skinny-mvp.png
  - title: comparison exploration
    description: 'I went through six rounds of the comparison model in Figma. Early on, I used a matrix with equipment tags as rows and vendors as columns. Later, I tried a drill-in for each tag to show every vendor''s price for one item, but we dropped that idea. The matrix is what shipped.'
    media: /assets/images/case-studies/ai-bid-leveling-comparison-exploration.png
  - title: price score
    description: 'In December, the wireframes rated each vendor''s product with a Price Score slider, ranging from Average to Very Good, and included price-rank arrows in the matrix. Red chips flagged quotes that didn''t match the schedule, like a unit quoted at 8000 CFM or with gas heat. Those chips ended up being the most valuable feature.'
    media: /assets/images/case-studies/ai-bid-leveling-price-score.png
  - title: document guidelines
    description: 'Each comparison begins with an upload, and the AI can only process what it receives. Document Guidelines are shown on the upload form, explaining which file types work, how to trim quotes to the relevant pages, and that clean product tables give the best results. From here on, each screen shows the shipped app with sample data.'
    media: /assets/images/case-studies/ai-bid-leveling-document-guidelines.png
  - title: basis of design
    description: 'The Basis of Design tab lists every tagged item from the engineer''s schedule, grouped by source file. When you open a tag, its details appear next to the original PDF, so anyone can check the extraction against the source page.'
    media: /assets/images/case-studies/ai-bid-leveling-basis-of-design.png
  - title: quote details
    description: 'Each quote opens with an AI-written summary of what it includes and what it leaves out, followed by its packages with prices and risk notes, shown next to the quote PDF. Flagged lines have a warning icon, so the estimator can focus on the lines that need attention first.'
    media: /assets/images/case-studies/ai-bid-leveling-quote-details.png
  - title: risk pills
    description: 'This is where the plan changed. Reliable pricing data was hard to get, so we couldn''t rely on a Price Score. Instead, we focused on a question the data could answer: does each quoted product fit the design? Every price in the Compare matrix became a Low, Medium, or High risk pill. Categories that no quote covers are listed at the top, and the selection total updates as the buyer picks winners.'
    media: /assets/images/case-studies/ai-bid-leveling-risk-pills.png
  - title: risk reasons
    description: 'When you select a row, panels slide out to show the Basis of Design next to each vendor''s package. Risky packages get a red border and a written reason for each flagged product, such as an air handler quoted at 6,000 CFM when 8,000 was scheduled. A pill shows the level of concern, and the reason explains why, so the buyer can trust it or challenge it.'
    media: /assets/images/case-studies/ai-bid-leveling-risk-reasons.png
  - title: summary report
    description: 'The AI summary report brings the whole project onto one page: what the schedule required, what each quote covered, where the risks are, and a recommended award. I first designed the report in Figma using real model output, then built it as summary cards that render the model''s markdown. The comparison can be exported to CSV or JSON when the team is ready to award.'
    media: /assets/images/case-studies/ai-bid-leveling-summary-report.png
---

