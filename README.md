# TCP vs UDP — Internet Protocols Explained Visually

[![TCP vs UDP — visual transport protocol laboratory](docs/diagrams/hero.svg)](https://satenderkumar3024.github.io/TCP-vs-UDP-Internet-Protocols-Explained-Visually/)

[![Launch interactive website](https://img.shields.io/badge/Launch-3D%20Network%20Studio-2563eb?style=for-the-badge)](https://satenderkumar3024.github.io/TCP-vs-UDP-Internet-Protocols-Explained-Visually/)

**Understand transport protocols through visual stories, interactive experiments and technical diagrams.**

![HTML](https://img.shields.io/badge/HTML5-Static-e34f26)
![CSS](https://img.shields.io/badge/CSS-Responsive-1572b6)
![JavaScript](https://img.shields.io/badge/JavaScript-Interactive-f7df1e)
![Tests](https://img.shields.io/badge/Node.js-Test%20runner-339933)

> The primary learning experience is a dependency-free 3D presentation served by GitHub Pages from `main:/docs`. The original Next.js source and earlier static lab are preserved for reference.

## Explore

| Resource | What you will learn |
|---|---|
| **[Launch 3D Network Studio](https://satenderkumar3024.github.io/TCP-vs-UDP-Internet-Protocols-Explained-Visually/)** | **Six interactive slides, rotatable 3D network, animated packet delivery and recovery** |
| [3D studio source](docs/index.html) | Self-contained HTML, Canvas 2D perspective renderer and JavaScript |
| [Interactive lab source](public/protocol-lab.html) | Normal delivery, loss and failure experiments |
| [Application architecture](docs/architecture.md) | Actual components, state and execution |
| [Visual protocol guide](docs/protocol-guide.md) | Internet stack, handshakes, streams and datagrams |
| [Validation and security](docs/validation.md) | Evidence, tests and release gates |

**Try locally:** clone the repository and open `docs/index.html` in your browser. The earlier lab is in `public/protocol-lab.html`. No dependency installation is required. GitHub displays HTML source rather than executing it.

## 3D guided presentation

| Slide | Interactive visualization |
|---|---|
| 01 · Network journey | Client, IP network and server in a rotatable perspective scene |
| 02 · Protocol stack | Four layered 3D blocks with step-by-step highlighting |
| 03 · TCP handshake | SYN → SYN-ACK → ACK with direction and control labels |
| 04 · TCP recovery | Normal delivery, loss/retransmission and persistent failure |
| 05 · UDP delivery | Datagram transmission, loss and absence of UDP-level recovery |
| 06 · Comparison | Two parallel TCP and UDP paths with explanatory events |

Use **Play**, **Event**, **Slide**, playback speed and camera orbit controls. The renderer projects real 3D coordinates onto a 2D canvas without external libraries. These are deterministic educational examples, not real packet captures or speed measurements.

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
    A["Learner opens website"] --> B["3D presentation / docs/index.html"]
    B --> C["Visual lessons and Internet stack"]
    B --> D["Launch interactive laboratory"]
    D --> E["Select protocol and scenario"]
    E --> F["Generate deterministic events"]
    F --> G["Step through events"]
    G --> H["3D animation, counters, event log"]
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
  index.html              3D presentation and interactive network studio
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

Open `docs/index.html` in any modern browser. To serve the studio locally and run the earlier lab's dependency-free tests:

```sh
node --test tests/protocol-lab.test.cjs
python3 -m http.server 8000 --directory docs
```

Open http://localhost:8000/. GitHub Pages is configured to deploy `main:/docs`; the earlier Vercel configuration is retained separately.

The previous Next.js implementation and its lockfile are preserved but are **not part of the static deployment**. Do not deploy that legacy runtime without patching and validating its dependencies. See [validation](docs/validation.md).

## Author and contributions

Created by **Satender Kumar** · [Portfolio](https://www.satenderkumar.com/) · [LinkedIn](https://www.linkedin.com/in/satender-kumar/).

Contributions are welcome through issues and pull requests. Support networking claims with authoritative standards. No license file is present; licensing terms have not been confirmed.

## Standards

[RFC 9293 — TCP](https://www.rfc-editor.org/rfc/rfc9293.html) · [RFC 768 — UDP](https://www.rfc-editor.org/rfc/rfc768.html) · [RFC 8085 — UDP usage](https://www.rfc-editor.org/rfc/rfc8085.html) · [RFC 9000 — QUIC](https://www.rfc-editor.org/rfc/rfc9000.html).
