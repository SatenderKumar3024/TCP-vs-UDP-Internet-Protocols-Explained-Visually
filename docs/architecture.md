# Application architecture

[Repository overview](../README.md) · [Protocol guide](protocol-guide.md) · [Validation](validation.md)

## Scope

This is a visual networking education application, not a packet capture, network benchmark, socket implementation or backend service. The new hosting configuration serves the standalone lab directly at the website root. The existing Next.js application is preserved as legacy source; the diagrams below describe both retained React navigation and the active standalone lab. The application uses five predefined React scenes and a separate deterministic browser laboratory. No database, user account system, API route or WebSocket is required by these features.

## System context

```mermaid
flowchart TD
    U["Learner / browser"] -->|"Open site"| H["Next.js application"]
    H -->|"Root layout"| P["Five-scene React page"]
    P -->|"Launch lab"| L["Static protocol-lab.html"]
    P -->|"Local state"| V["Visual scenes and detail panels"]
    L -->|"Local events"| M["Deterministic protocol model"]
    M -->|"Render event and counters"| R["Timeline, status and results"]
    R -->|"Next / reset / scenario"| L
    R -->|"Print"| O["Browser print dialog"]
    classDef input fill:#dbeafe,stroke:#2563eb,color:#172554
    classDef process fill:#ccfbf1,stroke:#0f766e,color:#134e4a
    classDef output fill:#dcfce7,stroke:#15803d,color:#14532d
    class U,H input
    class P,L,M process
    class V,R,O output
```

Blue: entry and hosting. Teal: execution. Green: presentation. The arrows show control and information flow, not real TCP or UDP traffic.

## Component responsibilities

| Component | Source | Input | Processing | Output / dependency | Failure risk |
|---|---|---|---|---|---|
| Root layout | [app/layout.tsx](../app/layout.tsx) | Page content | Metadata and CSS import | HTML shell | Build or hosting failure |
| Scene controller | [app/page.tsx](../app/page.tsx) | Next, previous, scene selector | React currentScene and showDetails | Selected JSX | Navigation or layout regression |
| UI primitives | [components/ui](../components/ui) | Component props | Buttons, cards, tabs and tooltips | React DOM | Dependency or accessibility regression |
| Styles | [app/globals.css](../app/globals.css) | DOM classes, motion preference | Tailwind and CSS keyframes | Illustrative animations | CSS or contrast issues |
| Lab model | [public/protocol-lab.html](../public/protocol-lab.html) | Protocol and scenario | model() constructs event array | Deterministic events | Inaccurate model if modified |
| Lab renderer | Same HTML | Event index | totals(), render(), reset() | Event log, counters, progress | JavaScript disabled or handler regression |
| Print | Same HTML | Print button | window.print() | Browser print dialog | Browser-dependent output |

## Runtime sequence

```mermaid
sequenceDiagram
    actor Learner
    participant Page as React page
    participant Lab as Static lab
    participant Model as model()
    participant UI as render()
    Learner->>Page: Open application
    Page-->>Learner: Scene 1 and launch link
    Learner->>Lab: Launch lab
    Learner->>Lab: Select TCP and loss
    Lab->>Model: Build deterministic events
    Model-->>Lab: Ordered event array
    loop Each next event
        Learner->>Lab: Click Next event
        Lab->>UI: Increment index and calculate totals
        UI-->>Learner: Packet label, status, event log
    end
    Learner->>Lab: Reset
    Lab->>Model: Rebuild events and reset index
```

The lab initializes on page load. No real networking calls occur in the model. The browser's ordinary HTTP request to retrieve the page is distinct from the simulated transport events.

## State transitions

```mermaid
stateDiagram-v2
    [*] --> Ready
    Ready --> Running: Next event
    Running --> Running: Advance index
    Running --> Complete: Last event
    Complete --> Ready: Reset or change selection
    Running --> Ready: Reset or change selection
    Ready --> Ready: Change selection
```

At completion, Next is disabled. Changing protocol or scenario clears the counters and event log. Refresh resets the application; no persistence is implemented.

## Representative data journey

| Stage | Input | Actual function | Result |
|---|---|---|---|
| 1 | TCP / loss | reset() | index = 0; model creates handshake and loss events |
| 2 | Next event | click handler | index increases within event array |
| 3 | Data attempt | model() event | attempt counter increases |
| 4 | Loss | model() event | Lost status, no delivered unit |
| 5 | Retry | model() event | One illustrative retransmission |
| 6 | Receipt and ACK | model() events | One delivered 100-byte example unit; ACK 1101 |
| 7 | End | render() | Next disabled |

## Operation and limitations

The repository has a Next.js App Router application and pnpm lockfile. The original README links a Vercel deployment; branch deployment is not automatically proven by committing source. The static lab can also run directly from a local HTML file, independent of Next.js. The static lab contains its own overview, stack diagram, experiment controls and references. The Vercel configuration skips dependency installation and publishes public/ only.

Build and release status is recorded in [validation](validation.md). There is no verified continuous deployment, monitoring, database, authentication, financial execution or real packet measurement pipeline.
