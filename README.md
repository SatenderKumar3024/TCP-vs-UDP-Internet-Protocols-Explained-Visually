# TCP vs UDP — Internet Protocols Explained Visually

[![TCP vs UDP — visual transport protocol laboratory](docs/diagrams/hero.svg)](https://v0-tcp-vs-udp-explained.vercel.app/)

[![Launch interactive website](https://img.shields.io/badge/Launch-Interactive%20Website-2563eb?style=for-the-badge)](https://v0-tcp-vs-udp-explained.vercel.app/)

**Understand transport protocols through visual stories, interactive experiments and technical diagrams.**

![HTML](https://img.shields.io/badge/HTML5-Static-e34f26)
![CSS](https://img.shields.io/badge/CSS-Responsive-1572b6)
![JavaScript](https://img.shields.io/badge/JavaScript-Interactive-f7df1e)
![Tests](https://img.shields.io/badge/Node.js-Test%20runner-339933)

> The redesigned website is a dependency-free static learning experience. Vercel is configured to serve it directly, with the original Next.js source retained for reference. Hosted availability depends on successful deployment; see the release status in GitHub.

## Explore

| Resource | What you will learn |
|---|---|
| [Hosted website](https://v0-tcp-vs-udp-explained.vercel.app/) | Interactive learning experience when the latest deployment succeeds |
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
    A["Learner opens website"] --> B["Static HTML learning page"]
    B --> C["Visual lessons and Internet stack"]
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

- Visual TCP/UDP overview, Internet stack, interactive laboratory and technical comparison.
- Original five-scene React implementation retained as legacy reference.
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
vercel.json                Static hosting and test gate
package.json              Legacy Next.js dependencies
pnpm-lock.yaml             Legacy dependency lockfile
```

## Run locally and verify

Open public/protocol-lab.html in any modern browser. To serve it locally and run the dependency-free tests:

```sh
node --test tests/protocol-lab.test.cjs
python3 -m http.server 8000 --directory public
```

Open http://localhost:8000/protocol-lab.html. The hosting configuration in vercel.json skips dependency installation, runs the native Node tests, serves only public/, and maps the root URL to the lab.

The previous Next.js implementation and its lockfile are preserved but are **not part of the static deployment**. Do not deploy that legacy runtime without patching and validating its dependencies. See [validation](docs/validation.md).

## Author and contributions

Created by **Satender Kumar** · [Portfolio](https://www.satenderkumar.com/) · [LinkedIn](https://www.linkedin.com/in/satender-kumar/).

Contributions are welcome through issues and pull requests. Support networking claims with authoritative standards. No license file is present; licensing terms have not been confirmed.

## Standards

[RFC 9293 — TCP](https://www.rfc-editor.org/rfc/rfc9293.html) · [RFC 768 — UDP](https://www.rfc-editor.org/rfc/rfc768.html) · [RFC 8085 — UDP usage](https://www.rfc-editor.org/rfc/rfc8085.html) · [RFC 9000 — QUIC](https://www.rfc-editor.org/rfc/rfc9000.html).
