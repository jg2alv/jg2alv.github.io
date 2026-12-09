---
title: speedify
summary: "JavaScript extension prototype that adds extra playback speeds to YouTube."
period: "2020-02"
origin: personal
technologyTags:
  - javascript
role: ""
repository: https://github.com/jg2alv/speedify
featured: false
order: 202002
visual: playback-speed
---
<h2 id="en-problem" aria-label="Problem">./problem</h2>

speedify explores a small, targeted extension of YouTube’s player interface. I built a JavaScript content script that defines eight additional playback rates from 2.25× to 4× in 0.25× increments and inserts them into the existing settings menu.

<h2 id="en-contribution" aria-label="My contribution">./contribution</h2>

Using bundled jQuery, the script waits for player controls, listens for the speed menu, and creates focusable options with radio-menu roles. Selecting a rate updates the video’s playbackRate, selected menu state, and displayed speed label.

<h2 id="en-results" aria-label="Results">./results</h2>

The project sharpened my understanding of content-script lifecycles, dynamic DOM manipulation, and keeping interface state aligned with media playback. Its main engineering challenge is the player rebuilding its controls: references and event handlers must remain valid across those changes. The saved implementation uses Manifest V2 and historical English-language selectors, so compatibility work is part of carrying the prototype forward.
