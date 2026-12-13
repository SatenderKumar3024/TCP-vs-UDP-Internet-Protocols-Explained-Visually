# TCP vs UDP — Internet Protocols Explained Visually

**Understand transport protocols through visual stories, interactive experiments and technical diagrams.**

![Next.js](https://img.shields.io/badge/Next.js-App%20Router-111827)
![React](https://img.shields.io/badge/React-19-087ea4)
![TypeScript](https://img.shields.io/badge/TypeScript-5-3178c6)
![Tailwind CSS](https://img.shields.io/badge/Tailwind%20CSS-3-0891b2)

> Enhancement under review. The existing hosted demo is the original version. The new interactive lab is available in source; release is blocked pending security and build verification.

## Explore

| Resource | What you will learn |
|---|---|
| [Existing live demo](https://v0-tcp-vs-udp-explained.vercel.app/) | Original five-scene explanation |
| [Interactive lab source](public/protocol-lab.html) | Normal delivery, loss and failure experiments |
| [Application architecture](docs/architecture.md) | Actual components, state and execution |
| [Visual protocol guide](docs/protocol-guide.md) | Internet stack, handshakes, streams and datagrams |
| [Validation and security](docs/validation.md) | Evidence, tests and release gates |

**Try the new lab locally:** clone this branch and open public/protocol-lab.html in your browser. No dependency installation is required. GitHub displays HTML source rather than executing it.

## TCP versus UDP

| TCP | UDP |
|---|---|
| Reliable ordered byte stream | Independent best-effort datagrams |
| Connection establishment and ACKs | No transport-level handshake or ACK |
| Built-in loss recovery and congestion control | Recovery and congestion control may be implemented above UDP |
| Header: 20–60 bytes | Header: 8 bytes |
| SSH, HTTP/1.1, HTTP/2 | DNS, RTP, QUIC / HTTP/3 |

TCP connections can fail. UDP has no fixed delivery percentage. Neither is universally faster; actual performance depends on the path and application.

## How the application works

```mermaid
flowchart TD
    A["Learner opens application"] --> B["React scene controller"]
    B --> C["Visual lessons"]
    B --> D["Launch interactive laboratory"]
    D --> E["Select protocol and scenario"]
    E --> F["Generate deterministic events"]
    F --> G["Step through events"]
    G --> H["Packet label, counters, event log"]
    H -->|"Next event"| G
    H -->|"Reset / change selection"| E
    classDef input fill:#dbeafe,stroke:#2563eb,color:#172554
    classDef process fill:#ccfbf1,stroke:#0f766e,color:#134e4a
    classDef output fill:#dcfce7,stroke:#15803d,color:#14532d
    class A,B input
    class D,E,F,G process
    class C,H output
```

Blue: entry and controller. Teal: processing. Green: output. The browser uses local state, not a backend or live packet capture.

## What happens when data is lost?

```mermaid
flowchart TD
    A["Data transmission"] --> B{"Protocol"}
    B -->|"TCP"| C["Detect loss and retransmit"]
    C --> D{"Recovery succeeds?"}
    D -->|"Yes"| E["Ordered byte delivery"]
    D -->|"No"| F["Connection error"]
    B -->|"UDP"| G["Datagram lost"]
    G --> H["No UDP-level automatic retry"]
    classDef fail fill:#fee2e2,stroke:#b91c1c,color:#7f1d1d
    classDef good fill:#dcfce7,stroke:#15803d,color:#14532d
    class F,G,H fail
    class E good
```

Conceptual flow, not a full TCP timer or congestion-control implementation. Applications can add recovery above UDP.

## Features

- Five visual learning scenes and detailed comparison tables.
- Six interactive lab scenarios with event log, counters, reset and print controls.
- Focus indicators, reduced-motion rules and responsive lab layout.
- Editable Mermaid diagrams and RFC-based explanations.
- Dependency-free tests for the laboratory.

## Repository structure

```text
app/
  layout.tsx              Root layout and metadata
  page.tsx                React learning scenes
  globals.css             CSS animations and accessibility
components/ui/            Reusable UI primitives
hooks/                    Existing helper hooks
lib/utils.ts              Class name utility
public/
  protocol-lab.html       Standalone interactive lab
docs/
  architecture.md         Architecture and runtime
  protocol-guide.md       Networking reference
  validation.md           Test evidence and release gates
tests/
  protocol-lab.test.cjs    Lab tests
package.json              Dependencies and scripts
pnpm-lock.yaml             Lockfile
```

## Local development

The full application uses Next.js, React, TypeScript, Tailwind CSS and Lucide icons. Use Node.js 22 and pnpm compatible with lockfile format 9.

```sh
pnpm install --frozen-lockfile
pnpm dev
```

Open http://localhost:3000 or http://localhost:3000/protocol-lab.html. These are local-development addresses, not published demo URLs.

**Security:** baseline dependencies are not approved for public production deployment. Follow the [release checklist](docs/validation.md).

## Verify

```sh
node --test tests/protocol-lab.test.cjs
pnpm exec tsc --noEmit
pnpm lint
pnpm build
```

The last three require installed dependencies and may expose existing configuration errors. Actual test and deployment status is in [validation](docs/validation.md).

## Author and contributions

Created by **Satender Kumar** · [Portfolio](https://www.satenderkumar.com/) · [LinkedIn](https://www.linkedin.com/in/satender-kumar/).

Contributions are welcome through issues and pull requests. Support networking claims with authoritative standards. No license file is present; licensing terms have not been confirmed.

## Standards

[RFC 9293 — TCP](https://www.rfc-editor.org/rfc/rfc9293.html) · [RFC 768 — UDP](https://www.rfc-editor.org/rfc/rfc768.html) · [RFC 8085 — UDP usage](https://www.rfc-editor.org/rfc/rfc8085.html) · [RFC 9000 — QUIC](https://www.rfc-editor.org/rfc/rfc9000.html).
