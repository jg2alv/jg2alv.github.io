---
title: Deforestation Patrol
summary: "C simulation that dispatches drone teams to deforestation alerts over UDP."
period: "2025-02"
origin: academic
discipline: Redes de Computadores
disciplineTags:
  - redes
technologyTags:
  - c
  - pthreads
role: "Implemented UDP messaging, Dijkstra-based dispatch, and synchronized POSIX client threads in C."
repository: https://github.com/jg2alv/tp2-redes
featured: false
order: 202502
visual: deforestation-patrol
---
<h2 id="en-problem" aria-label="Problem">./problem</h2>

Deforestation Patrol connects environmental monitoring, concurrent processing, and graph algorithms in a simulated response system for Brazil’s Legal Amazon. Built in C, the application exchanges UDP messages between a client that simulates sensors and drone missions and a server responsible for coordinating alerts. It supports IPv4 and IPv6.

<h2 id="en-contribution" aria-label="My contribution">./contribution</h2>

The server represents cities and flight routes as a weighted graph. For each alert, Dijkstra’s algorithm identifies the nearest available drone team, accounting for teams already assigned to other missions. A binary protocol carries telemetry, dispatch orders, acknowledgments, and completion messages so that monitoring and response can progress through a shared lifecycle.

<h2 id="en-results" aria-label="Results">./results</h2>

On the client, four POSIX threads separate monitoring, telemetry, dispatch reception, and mission simulation. Shared state and mutex synchronization connect these activities. The project brings together communication protocols, shortest-path decisions, and coordination between independent execution flows, without relying on real sensors or physical drones.
