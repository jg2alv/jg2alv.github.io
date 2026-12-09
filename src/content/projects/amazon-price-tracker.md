---
title: AmazonPriceTracker
summary: "Prototype for tracking Amazon wishlist prices and plotting their history."
period: "2020-02"
origin: personal
technologyTags:
  - python
  - pyppeteer
  - matplotlib
  - json
  - browser-automation
role: ""
repository: https://github.com/jg2alv/AmazonPriceTracker
featured: false
order: 202002
visual: wishlist-history
---
<h2 id="en-problem" aria-label="Problem">./problem</h2>

AmazonPriceTracker explores a workflow for following the prices of items in a shared Amazon wishlist. Its browser-automation code scrolls through the list and extracts prices together with product identifiers, links, images, bylines, and additional detail fields.

<h2 id="en-contribution" aria-label="My contribution">./contribution</h2>

The persistence layer is designed around date-keyed snapshots in a local JSON file. A plotting component groups observations by product and draws price histories using Matplotlib, while a read-only argument routes directly to previously collected data.

<h2 id="en-results" aria-label="Results">./results</h2>

The repository is an unfinished prototype rather than a ready-to-use tracker. It demonstrates the intended path from browser extraction to structured local history and visual comparison, but initialization and item-reconciliation defects need correction before the complete workflow can be presented as working.
