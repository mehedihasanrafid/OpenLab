# OL-14 — Computer Networking Playground

**Status:** Draft specification; proposed, not implemented or validated.  
**Parent:** [[../OpenLab]] · [[../Architecture/Platform-Architecture]]  
**Route:** `/labs/networking` (proposed)

## 1. Purpose
Understand IP addressing and simplified packet forwarding through a local network simulator.

## 2. Scope

### MVP
IPv4 subnet/CIDR calculator; topology editor with hosts, switches and routers; interface IPs; links; simplified ARP and IPv4 forwarding; ping-like packet animation and event log.

### Advanced backlog (not required for MVP)
IPv6, VLANs, routing protocol demonstrations, TCP state machine, DNS, NAT, packet field inspector. Not a real network scanner, packet capture tool or device configurator.

## 3. User workflow and UI/UX
Topology canvas, device inspector, address table, packet controls, event log, step playback. Provide tabular topology and explain why a packet is dropped.

Common requirements: example presets, reset, help, valid input states, responsive layout, keyboard access, reduced motion and light/dark theme. Preserve domain-specific visual clarity; expose units, assumptions and model limitations. Exact screen dimensions and individual tool route slugs will be finalized during deep specification.

## 4. Domain model and computation
IPv4 validated four octets, prefix 0–32; unsigned bit operations or BigInt; network=address&mask. /31 and /32 special cases documented (point-to-point / host route). Simulate local subnet/ARP and longest-prefix routing over explicit tables; TTL decrement, unresolved path and loop handling. Model intentionally simplified, not full protocol stack.

Keep calculation logic independent of React and verify known-answer fixtures before trusting visualization. Set explicit precision, bounds and tolerance during detailed implementation design.

## 5. Data and assets
Candidate RFC 791, RFC 4632, RFC 3021, RFC 826 and relevant standards; self-authored topology fixtures; no real packets sent.

All candidate references are unverified in this draft. Record exact dataset version, licence, retrieval date and transformation before redistribution.

## 6. Component and code architecture
TopologyCanvas, DevicePalette, InterfaceEditor, SubnetCalculator, RouteTable, PacketPlayback, EventLog; IP parser, subnet functions, forwarding engine.

Use the shared platform contract; keep module-specific logic in `modules/networking/domain`. Thin route/page coordinators and lazy-load expensive visualizations. Store preferences locally; add versioned import/export only where applicable. Validate all imported data and provide reset.

## 7. Acceptance criteria and test fixtures
- 192.168.1.10/24 network .0, broadcast .255, typical usable count 254; /31 and /32 correct semantics; disconnected topology drops with reason; longest prefix wins; TTL prevents infinite loops.
- All MVP controls produce the documented effect; no placeholder output.
- Invalid inputs show actionable errors; no misleading numerical output.
- Check keyboard controls, mobile/desktop layouts, theme contrast and reduced motion.
- Verify initial static-hosted experience without a backend; explicitly test any offline claim.
- Report actual test execution and scientific/data verification separately.

## 8. Implementation sequence
Subnet calculator → topology editor → forwarding/ARP → packet playback.

## 9. AI implementation handoff (draft)
Read this note, the master plan and shared architecture. First produce a precise tool registry, UI state diagram, types, data provenance plan, pure function contracts, known-answer tests and file ownership list. Then implement only the agreed MVP in this module; do not install libraries, change shared tokens, or touch other modules without documenting the reason and receiving approval. Use existing shared components. Run relevant tests and report actual outcomes, incomplete areas and next steps. Do not fabricate scientific values or pretend a mockup is functional.

## 10. Open decisions
- [ ] Review MVP features and whether to merge related candidate tools.
- [ ] Finalize screen layouts, tool routes and state interactions.
- [ ] Verify sources/licences and choose exact implementation dependencies.
- [ ] Set numeric tolerances, runtime caps and accessibility acceptance details.
- [ ] Approve full specification before implementation.

## 11. Changelog
- 2026-11-27: Initial planning draft based on selected module idea. No code or dataset generated.
