---
testimonial_heading: About the product
title: Blockchain Explorer
description: 'BlockScout is an open-source explorer for Ethereum-style blockchains. In 2018, I designed its interface and built much of the front end. This included a live homepage where new blocks appear as they''re mined and a theming system with ready-made palettes for ten other networks.'
problem: 'A blockchain is always running. New blocks and transactions come in every few seconds, and each address and token has its own history. The public proof-of-authority network behind BlockScout needed an open-source explorer that could show this stream in real time. Since any Ethereum-style chain could use its own copy, the interface also needed to match another network''s brand without a full redesign.'
role: 'I was the designer on the BlockScout team at Gaslight, now called Launch Scout. I started by exploring layouts and themes in Illustrator, then moved to designing in the browser. I wrote EEx templates and Sass for the explorer''s pages, and worked on animations, loading states, mobile layouts, and theme stylesheets. Between May and November 2018, I made 194 commits. The engineers handled the Elixir indexer, live data feeds, and the APIs behind the pages.'
outcome: 'BlockScout launched as its network''s explorer in 2018 and has remained open source. By the end of October, the repo included themes for ten more networks. Each theme is a three-color variables file that a fork can swap in, along with a short setup guide for teams running their own copy. BlockScout is still maintained and now runs explorers for many Ethereum-compatible chains.'
cover_image: /assets/images/case-studies/thumbnails/blockchain-explorer-thumbnail.png
illustration: /assets/images/case-studies/illustrations/blockchain-explorer-illustration.svg
color: purple
category: product design
services:
  - name: UI Design
    timeline: 6 weeks
    tags:
      - name: Wireframes
      - name: Mockups
      - name: Adobe Illustrator
      - name: Theming
  - name: Web Development
    timeline: 6 months
    tags:
      - name: HTML (EEx)
      - name: CSS (Sass)
      - name: Bootstrap
      - name: Animation
      - name: Responsive
testimonial: 'BlockScout is an open-source block explorer for Ethereum-compatible blockchains, still maintained by the Blockscout team and used by networks across the ecosystem.'
cite: BlockScout
icon: "\U0001F52D"
tags:
  - name: Web3
size: small
grid_order: 6
visible: true
solutions:
  - title: layout exploration
    description: 'Before building, I tried out layouts in Illustrator, like a navigation sidebar next to the content and a dark rail for network stats. In the final explorer, navigation moved to a top bar, which gave long hashes the full width. It also kept the colored edge that helps you quickly tell different types of transactions apart. glance.'
    media: /assets/images/case-studies/blockchain-explorer-layout-exploration.png
  - title: blockchain summary
    description: 'The home page is the main place for network activity. It shows key performance stats at the top, with the latest blocks and transactions listed below.'
    media: /assets/images/case-studies/blockchain-summary.png
  - title: real-time blocks
    description: 'New blocks appear on the home page as they''re mined, and each new transaction fades in at the top of its list. This way, the page shows the network in motion without needing to refresh. I adjusted the timing over several rounds to keep the motion smooth, even with a new block every few seconds.'
    media: /assets/images/case-studies/blockchain-explorer-real-time-blocks.gif
  - title: loading states
    description: 'Sometimes a block is mined before the explorer finishes importing it. Instead of leaving a gap, its row shows up right away with a spinner and the message "Block Mined, awaiting import..." The details fill in when the data arrives. Lists that are still loading show placeholder rows. I also replaced Bootstrap''s default spinner with a custom one for BlockScout.'
    media: /assets/images/case-studies/blockchain-explorer-loading-states.gif
  - title: address transactions
    description: 'Every address on the chain has its own page that records all of its activity, with a complete history of transactions to browse. Color cues set the transaction types apart, and links let people drill into each block, transaction, and address along the way.'
    media: /assets/images/case-studies/blockchain-address-transactions.png
  - title: token transfers
    description: 'One transaction can hold several token transfers. I grouped them into a single ledger so nobody has to dig for them, and each group expands to the full list or collapses to save space.'
    media: /assets/images/case-studies/blockchain-address-tokens.png
  - title: token holdings
    description: 'Each address also breaks down the tokens it holds. The list can be searched, which matters for addresses holding a long list of tokens.'
    media: /assets/images/case-studies/blockchain-token-holdings-modal.png
  - title: mobile
    description: 'Hashes are long and phone screens aren''t. I reworked the block, transaction, and address layouts for small screens so each tile stacks its hash, addresses, and value instead of squeezing them onto one line, and the live animations run on phones too.'
    media: /assets/images/case-studies/blockchain-explorer-mobile.gif
  - title: chain themes
    description: 'Any Ethereum-style network can run its own BlockScout, so the interface had to take on other brands. Each theme is a small Sass variables file: a primary color for the header and highlights, a secondary for tooltips and the chart''s second line, a tertiary for links, and the network''s own logo. In October 2018 I designed and committed themes for ten networks, all running on the same templates.'
    media: /assets/images/case-studies/blockchain-explorer-chain-themes.png
---

