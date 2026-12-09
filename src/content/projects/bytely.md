---
title: bytely
summary: "URL shortener with an Express backend and MongoDB storage."
period: "2020-01"
origin: personal
technologyTags:
  - javascript
  - node-js
  - express
  - mongodb
  - mustache
  - html
  - css
role: ""
repository: https://github.com/jg2alv/bytely
featured: false
order: 202001
visual: url-shortener
---
<h2 id="en-problem" aria-label="Problem">./problem</h2>

bytely implements the core flow of a URL-shortening service: submit a destination, store a compact identifier, and open the original address through a short link. I connected a browser interface that checks URL syntax and submits destinations through Fetch to an Express backend, with clipboard integration and visual feedback for generated links.

<h2 id="en-contribution" aria-label="My contribution">./contribution</h2>

The backend uses Mustache views and Mongoose models to store destinations and identifiers in MongoDB. The controller derives candidate identifiers from Adler-32 checksums and retries while a matching record exists, then saves the new link. Opening a stored identifier renders a page that uses browser JavaScript to navigate to its destination.

<h2 id="en-results" aria-label="Results">./results</h2>

The implementation brings together asynchronous database operations, server-rendered templates, and browser events in one end-to-end flow. It also highlights the difference between checking for collisions in application code and enforcing uniqueness in the database. Server-side destination validation, stronger error handling, and a unique database index remain concrete next steps for production use.
