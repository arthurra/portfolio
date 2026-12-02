---
title: Blockchain Explorer
description: >-
  BlockScout is an open-source explorer for Ethereum-style blockchains. In 2018
  I designed its interface and wrote much of its front end, from a live home
  page where new blocks slide in as they're mined to a theming system with
  ready-made palettes for ten other networks.
problem: >-
  A blockchain never stops. New blocks and transactions arrive every few
  seconds, and every address and token carries a history behind it. The public
  proof-of-authority network behind BlockScout needed an open-source explorer
  that made that stream readable as it happened. Because any Ethereum-style
  chain could run its own copy, the interface also had to take on another
  network's brand without a redesign.
role: >-
  I was the designer on the BlockScout team at Gaslight, now Launch Scout. I
  explored layouts and themes in Illustrator, then designed in the browser,
  writing the EEx templates and Sass for the explorer's pages along with its
  animations, loading states, mobile layouts, and theme stylesheets, across 194
  commits between May and November 2018. The engineers built the Elixir
  indexer, the live data feeds, and the APIs behind the pages.
outcome: >-
  BlockScout went live as its network's explorer in 2018 and stayed open
  source. By the end of October the repo also held themes for ten more
  networks, each a three-color variables file a fork can swap in, with a short
  setup guide for teams running their own copy. BlockScout is still maintained
  today and runs explorers for many Ethereum-compatible chains.
cover_image: /assets/images/case-studies/thumbnails/blockchain-explorer-thumbnail.png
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
testimonial_heading: About the product
testimonial: >-
  BlockScout is an open-source block explorer for Ethereum-compatible
  blockchains, still maintained by the Blockscout team and used by networks
  across the ecosystem.
cite: BlockScout
icon: "\U0001F52D"
color: purple
tags:
  - name: Web3
visible: true
size: small
grid_order: 11
solutions:
  - title: layout exploration
    description: >-
      Before building, I explored layouts in Illustrator, including a
      navigation sidebar beside the content and a dark rail for network
      stats. The shipped explorer moved navigation into a top bar, which gave
      long hashes the full width, and kept the colored edge that tells one
      kind of transaction from another at a glance.
    media: /assets/images/case-studies/blockchain-explorer-layout-exploration.png
  - title: blockchain summary
    description: >-
      The home page is the hub for activity on the network. It shows the vital
      stats for the network's performance up top, with the latest blocks and
      transactions underneath.
    media: /assets/images/case-studies/blockchain-summary.png
  - title: real-time blocks
    description: >-
      New blocks slide onto the home page as they're mined, and each new
      transaction fades in at the top of its list, so the page shows the
      network moving without a refresh. I tuned the timing over several rounds
      so the motion stayed smooth with a new block every few seconds.
    media: /assets/images/case-studies/blockchain-explorer-real-time-blocks.gif
  - title: loading states
    description: >-
      A block can be mined before the explorer has finished importing it.
      Rather than leave a gap, its row appears right away with a spinner and
      "Block Mined, awaiting import..." and fills in when the data lands. Lists
      that are still loading show placeholder rows, and I replaced Bootstrap's
      default spinner with one drawn for BlockScout.
    media: /assets/images/case-studies/blockchain-explorer-loading-states.gif
  - title: address transactions
    description: >-
      Every address on the chain has its own page that records all of its
      activity, with a complete history of transactions to browse. Color cues
      set the transaction types apart, and links let people drill into each
      block, transaction, and address along the way.
    media: /assets/images/case-studies/blockchain-address-transactions.png
  - title: token transfers
    description: >-
      One transaction can hold several token transfers. I grouped them into a
      single ledger so nobody has to dig for them, and each group expands to
      the full list or collapses to save space.
    media: /assets/images/case-studies/blockchain-address-tokens.png
  - title: token holdings
    description: >-
      Each address also breaks down the tokens it holds. The list can be
      searched, which matters for addresses holding a long list of tokens.
    media: /assets/images/case-studies/blockchain-token-holdings-modal.png
  - title: mobile
    description: >-
      Hashes are long and phone screens aren't. I reworked the block,
      transaction, and address layouts for small screens so each tile stacks
      its hash, addresses, and value instead of squeezing them onto one line,
      and the live animations run on phones too.
    media: /assets/images/case-studies/blockchain-explorer-mobile.gif
  - title: chain themes
    description: >-
      Any Ethereum-style network can run its own BlockScout, so the interface
      had to take on other brands. Each theme is a small Sass variables file: a
      primary color for the header and highlights, a secondary for tooltips and
      the chart's second line, a tertiary for links, and the network's own
      logo. In October 2018 I designed and committed themes for ten networks,
      all running on the same templates.
    media: /assets/images/case-studies/blockchain-explorer-chain-themes.png
illustration: /assets/images/case-studies/illustrations/blockchain-explorer-illustration.svg
---
