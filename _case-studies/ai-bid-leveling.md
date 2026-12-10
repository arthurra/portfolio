---
title: AI Bid Leveling
description: 'Bid Day takes vendor quotes and lines them up next to the engineer''s equipment schedule, making it easy for contractors to see which bids match the specs before choosing a winner. I designed it for Configure and wrote most of the view markup.'
problem: 'On bid day, a mechanical contractor receives a stack of vendor quote PDFs and needs to check each one against the engineer''s equipment schedule, called the Basis of Design. Comparing these bids used to mean reading every quote line by line and matching each item to a tag on the schedule. Finding the lowest price was simple, but figuring out if it matched the specified equipment was much harder.'
role: 'At Configure, I designed Bid Day from the first wireframes to the final screens and wrote the view markup in Razor, along with the stylesheet for Blazorise and Bootstrap 5. I made over half of the app''s total commits. The engineers at Configure handled the PDF parsing, risk scoring, and LLM summaries that my screens display.'
outcome: 'Bid Day launched at bidday.ai using Blazor WebAssembly. The comparison page was live just nine days after the first wireframes. Features like selections, risk pills, and the AI summary report were added by April 2025. The same codebase also powered a second app for submittals.'
results:
  - figure: 9 days
    label: from first wireframes to live comparison
  - figure: 6 rounds
    label: of the comparison model
  - figure: Over half
    label: 'of the app''s commits'
  - figure: 2 apps
    label: from the same codebase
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
client_note: designed it + wrote most of the markup
icon: ⚖️
tags:
  - name: Construction
  - name: AI
size: large
aspect: tall
grid_order: 2
visible: true
solutions:
  - phase: Wireframe the comparison
    title: skinny mvp
    description: 'Before designing the full product, I focused on what a contractor actually needs on bid day. The process was simple: upload the quotes, let the system read them, check the results, and pick a winner for each line. I wireframed this as a skinny MVP alongside a more complete version with projects, the Basis of Design, and manual entry, so the team could see what we were postponing and agree on what to build first.'
    media: /assets/images/case-studies/ai-bid-leveling-skinny-mvp.png
    media_alt: 'Eight grayscale wireframes of the skinny MVP flow: importing quote PDFs, a scanning progress screen, the quotes list and quote details, one vendor''s line items, the Selections matrix, and vendor panels side by side.'
  - phase: Wireframe the comparison
    title: comparison exploration
    description: 'I went through six rounds of the comparison model in Figma. Early on, I used a matrix with equipment tags as rows and vendors as columns. Later, I tried a drill-in for each tag to show every vendor''s price for one item, but we dropped that idea. The matrix is what shipped.'
    media: /assets/images/case-studies/ai-bid-leveling-comparison-exploration.png
    media_alt: 'Two wireframes from the fuller version with a projects sidebar: a Selections matrix with equipment tags as rows and vendors as columns, and a drill-in for tag TD-04 listing each vendor''s total with a Select button.'
  - phase: Wireframe the comparison
    title: price score
    description: 'In December, the wireframes rated each vendor''s product with a Price Score slider, ranging from Average to Very Good, and included price-rank arrows in the matrix. Red chips flagged quotes that didn''t match the schedule, like a unit quoted at 8000 CFM or with gas heat. Those chips ended up being the most valuable feature.'
    media: /assets/images/case-studies/ai-bid-leveling-price-score.png
    media_alt: 'A Selections wireframe with three vendor panels side by side. Two show a Price Score slider, rated Very Good and Above Average, and Vendor 03 has red chips flagging 8000 CFM and gas heat.'
  - phase: Show what the AI read
    title: document guidelines
    description: 'Each comparison begins with an upload, and the AI can only process what it receives. Document Guidelines are shown on the upload form, explaining which file types work, how to trim quotes to the relevant pages, and that clean product tables give the best results. From here on, each screen shows the shipped app with sample data.'
    media: /assets/images/case-studies/ai-bid-leveling-document-guidelines.png
    media_alt: 'The Start a New Project form, with four Document Guidelines cards on accepted file types, focusing on relevant pages, keeping files small and using clear product tables, above upload fields for quote and Basis of Design files.'
  - phase: Show what the AI read
    title: basis of design
    description: 'The Basis of Design tab lists every tagged item from the engineer''s schedule, grouped by source file. When you open a tag, its details appear next to the original PDF, so anyone can check the extraction against the source page.'
    media: /assets/images/case-studies/ai-bid-leveling-basis-of-design.png
    media_alt: 'The Basis of Design tab for a sample office renovation, listing tagged items from a mechanical schedule PDF. AHU-1 is open in a Product Details panel beside the original schedule page.'
  - phase: Show what the AI read
    title: quote details
    description: 'Each quote opens with an AI-written summary of what it includes and what it leaves out, followed by its packages with prices and risk notes, shown next to the quote PDF. Flagged lines have a warning icon, so the estimator can focus on the lines that need attention first.'
    media: /assets/images/case-studies/ai-bid-leveling-quote-details.png
    media_alt: 'Vendor B''s quote, opening with an AI summary that notes the missing energy recovery unit and an undersized AHU-1, then packages with prices and warning icons on flagged tags, beside the quote PDF.'
  - phase: Compare on risk, not price
    title: risk pills
    description: 'This is where the plan changed. Reliable pricing data was hard to get, so we couldn''t rely on a Price Score. Instead, we focused on a question the data could answer: does each quoted product fit the design? Every price in the Compare matrix became a Low, Medium, or High risk pill. Categories that no quote covers are listed at the top, and the selection total updates as the buyer picks winners.'
    media: /assets/images/case-studies/ai-bid-leveling-risk-pills.png
    media_alt: 'The Compare Quotes matrix with equipment categories as rows and three vendor quotes as columns, each price shown as a green, yellow or red risk pill. A red banner notes one category no quote covers, and totals run along the bottom.'
  - phase: Compare on risk, not price
    title: risk reasons
    description: 'When you select a row, panels slide out to show the Basis of Design next to each vendor''s package. Risky packages get a red border and a written reason for each flagged product, such as an air handler quoted at 6,000 CFM when 8,000 was scheduled. A pill shows the level of concern, and the reason explains why, so the buyer can trust it or challenge it.'
    media: /assets/images/case-studies/ai-bid-leveling-risk-reasons.png
    media_alt: 'The air handling units row opened into panels, with the Basis of Design beside Vendors A, B and C. Vendor B''s panel has a red Risk Warning border and reasons: AHU-1 quoted at 6,000 CFM against 8,000 scheduled, and no model number for AHU-2.'
  - phase: Compare on risk, not price
    title: summary report
    description: 'The AI summary report brings the whole project onto one page: what the schedule required, what each quote covered, where the risks are, and a recommended award. I first designed the report in Figma using real model output, then built it as summary cards that render the model''s markdown. The comparison can be exported to CSV or JSON when the team is ready to award.'
    media: /assets/images/case-studies/ai-bid-leveling-summary-report.png
    media_alt: 'The Project Summary report: a Basis of Design summary, a table of three quotes with totals and categories covered, an analysis of each vendor''s risks, a recommended split award, and a conclusion.'
---

